using AutoMapper;
using GadgetHub.Server.Data;
using GadgetHub.Server.DTOs;
using GadgetHub.Server.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using System.Net.Http;
using System.Net.Http.Json;

namespace GadgetHub.Server.Service
{
    public class DistributorDispatchService
    {
        private readonly IHttpClientFactory _httpClientFactory;
        private readonly IMapper _mapper;
        private readonly ILogger<DistributorDispatchService> _logger;
        private readonly AppDbContext _context;

        // Distributor ID to endpoint URL mapping
        private readonly Dictionary<int, string> _distributorEndpoints = new()
        {
            { 1, "https://localhost:7021/api/FinalQuotation" }, // TechWorld
            { 2, "https://localhost:7295/api/FinalQuotation" }, // Electrocom
            { 3, "https://localhost:7092/api/FinalQuotation" }  // GadgetCentral
        };

        public DistributorDispatchService(
            IHttpClientFactory httpClientFactory,
            IMapper mapper,
            ILogger<DistributorDispatchService> logger,
            AppDbContext context)
        {
            _httpClientFactory = httpClientFactory;
            _mapper = mapper;
            _logger = logger;
            _context = context;
        }

        public async Task<FinalQuotation> CreateFinalQuotationAsync(FinalQuotationDTO dto)
        {
            // 1. Save locally
            var finalQuotation = new FinalQuotation
            {
                CustomerId = dto.CustomerId,
                QuotationRequestId = dto.QuotationRequestId,
                CustomerName = dto.CustomerName,
                CustomerEmail = dto.CustomerEmail,
                CustomerPhone = dto.CustomerPhone,
                ShippingAddress = dto.ShippingAddress,
                ShippingDate = dto.ShippingDate,
                status = dto.status,
                Products = dto.Products.Select(p => new FinalQuoteProductInfo
                {
                    ProductId = p.ProductId,
                    ProductName = p.ProductName,
                    Price = p.Price,
                    Stock = p.Stock,
                    DistributorId = p.DistributorId
                }).ToList()
            };

            _context.FinalQuotations.Add(finalQuotation);
            await _context.SaveChangesAsync();

            // 2. Group products by distributor
            var groupedByDistributor = dto.Products
                .GroupBy(p => p.DistributorId)
                .ToDictionary(g => g.Key, g => g.ToList());

            // 3. Dispatch each group
            foreach (var distributorGroup in groupedByDistributor)
            {
                int distributorId = distributorGroup.Key;
                var productsForDistributor = distributorGroup.Value;

                if (!_distributorEndpoints.TryGetValue(distributorId, out var url))
                {
                    _logger.LogWarning($"No endpoint defined for Distributor ID {distributorId}");
                    continue;
                }

                var dispatchDto = new FinalQuotationDispatchDTO
                {
                    GadgetHubFinalQuotationId = finalQuotation.FinalQuotationId,
                    CustomerId = dto.CustomerId,
                    QuotationRequestId = dto.QuotationRequestId,
                    CustomerName = dto.CustomerName,
                    CustomerEmail = dto.CustomerEmail,
                    CustomerPhone = dto.CustomerPhone,
                    ShippingAddress = dto.ShippingAddress,
                    ShippingDate = dto.ShippingDate,
                    status = dto.status,
                    Products = productsForDistributor.Select(p => new FinalQuoteProductInfoDTO
                    {
                        // Skip FinalQuoteProductInfoId
                        ProductId = p.ProductId,
                        ProductName = p.ProductName,
                        Price = p.Price,
                        Stock = p.Stock,
                        DistributorId = p.DistributorId
                    }).ToList()
                };


                try
                {
                    var client = _httpClientFactory.CreateClient();
                    var response = await client.PostAsJsonAsync(url, dispatchDto);

                    if (!response.IsSuccessStatusCode)
                    {
                        _logger.LogError($"Failed to send to distributor {distributorId}. StatusCode: {response.StatusCode}");
                    }
                }
                catch (Exception ex)
                {
                    _logger.LogError(ex, $"Exception while sending to distributor {distributorId}");
                }
            }

            return finalQuotation;
        }

        // Dispatch products of an existing FinalQuotation without creating a new DB record
        public async Task DispatchExistingFinalQuotationAsync(int finalQuotationId)
        {
            var existing = await _context.FinalQuotations
                .Include(f => f.Products)
                .FirstOrDefaultAsync(f => f.FinalQuotationId == finalQuotationId);
            if (existing == null)
            {
                throw new InvalidOperationException("FinalQuotation not found for dispatch.");
            }

            // Group by distributor based on the saved products
            var groupedByDistributor = existing.Products
                .GroupBy(p => p.DistributorId)
                .ToDictionary(g => g.Key, g => g.ToList());

            foreach (var distributorGroup in groupedByDistributor)
            {
                int distributorId = distributorGroup.Key;
                var productsForDistributor = distributorGroup.Value;

                if (!_distributorEndpoints.TryGetValue(distributorId, out var url))
                {
                    _logger.LogWarning($"No endpoint defined for Distributor ID {distributorId}");
                    continue;
                }

                var dispatchDto = new FinalQuotationDispatchDTO
                {
                    GadgetHubFinalQuotationId = existing.FinalQuotationId,
                    CustomerId = existing.CustomerId,
                    QuotationRequestId = existing.QuotationRequestId,
                    CustomerName = existing.CustomerName,
                    CustomerEmail = existing.CustomerEmail,
                    CustomerPhone = existing.CustomerPhone,
                    ShippingAddress = existing.ShippingAddress,
                    ShippingDate = existing.ShippingDate,
                    status = existing.status,
                    Products = productsForDistributor.Select(p => new FinalQuoteProductInfoDTO
                    {
                        ProductId = p.ProductId,
                        ProductName = p.ProductName,
                        Price = p.Price,
                        Stock = p.Stock,
                        DistributorId = p.DistributorId
                    }).ToList()
                };

                try
                {
                    var client = _httpClientFactory.CreateClient();
                    var response = await client.PostAsJsonAsync(url, dispatchDto);
                    if (!response.IsSuccessStatusCode)
                    {
                        _logger.LogError($"Failed to send to distributor {distributorId}. StatusCode: {response.StatusCode}");
                    }
                }
                catch (Exception ex)
                {
                    _logger.LogError(ex, $"Exception while sending to distributor {distributorId}");
                }
            }
        }


    }
}
