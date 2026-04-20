using AutoMapper;
using GadgetHub.Server.Controllers;
using GadgetHub.Server.Data;
using GadgetHub.Server.DTOs;
using GadgetHub.Server.Models;
using GadgetHub.Server.Repository;

namespace GadgetHub.Server.Service
{
    public class FinalQuotationService
    {
        private readonly AppDbContext _context;
        private readonly IMapper _mapper;
        private readonly QuotationResponseRepo _quotationResponseRepo;
        private readonly QuotationRequestRepo _quotationRequestRepo;
        private readonly ProductRepo _productRepo;
        private readonly FinalQuotationRepo _finalQuotationRepo;
        private readonly ILogger _logger;

        public FinalQuotationService(
            AppDbContext context,
            IMapper mapper, 
            QuotationResponseRepo quotationResponseRepo, 
            QuotationRequestRepo quotationRequestRepo,
            ProductRepo productRepo,
            FinalQuotationRepo finalQuotationRepo,
            ILogger<FinalQuotationService> logger)
        {
            _context = context;
            _mapper = mapper;
            _quotationResponseRepo = quotationResponseRepo;
            _quotationRequestRepo = quotationRequestRepo;
            _productRepo = productRepo;
            _finalQuotationRepo = finalQuotationRepo;
            _logger = logger;


        }

        public async Task<FinalQuotationDTO> GenerateFinalQuotationAsync(int quotationRequestId)
        {
            _logger.LogInformation("The request call this method successfully");
            var quotationResponses = _quotationResponseRepo.GetAllById(quotationRequestId);
            //_logger.LogInformation((quotationResponses.Count).ToString());
            if (quotationResponses.Count != 3)
            {
                return null;
            }

            var quotationRequest = _quotationRequestRepo.GetById(quotationRequestId);

            var selectedProducts = new List<FinalQuoteProductInfoDTO>();

            foreach (var requestedProduct in quotationRequest.Products)
            {
                int requestedProductId = requestedProduct.ProductId;
                int requestedStock = requestedProduct.Stock;

                // Match products with enough stock in each response
                var matchingOffers = quotationResponses
                    .SelectMany(response => response.Products
                        .Where(p => p.ProductId == requestedProductId && p.Stock >= requestedStock)
                        .Select(p => new
                        {
                            DistributorId = response.DistributorId,
                            Product = p
                        }))
                    .ToList();

                if (matchingOffers.Count == 0)
                {
                    return null; // Not enough valid offers
                }

                // Choose the cheapest matching product
                var cheapest = matchingOffers.OrderBy(x => x.Product.Price).First();

                var productDetails = _productRepo.Get(requestedProductId);

                selectedProducts.Add(new FinalQuoteProductInfoDTO
                {
                    ProductId = requestedProductId,
                    ProductName = productDetails.ProductName,  
                    Price = (int)cheapest.Product.Price, 
                    Stock = requestedStock,
                    DistributorId=cheapest.DistributorId
                });
            }

            var finalQuotation = new FinalQuotationDTO
            {
                CustomerId = quotationRequest.Customer.CustomerId,
                QuotationRequestId = quotationRequest.QuotationRequestId,
                CustomerName = quotationRequest.Customer.CustomerName,
                CustomerEmail = quotationRequest.Customer.CustomerEmail,
                CustomerPhone = quotationRequest.Customer.CustomerPhone,
                ShippingAddress = quotationRequest.Customer.CustomerAddress,
                ShippingDate = DateOnly.FromDateTime(DateTime.Today.AddDays(3)),
                Products = selectedProducts,
                status = "Quotation Pending"
                
            };
            
            var finalQuotations = _mapper.Map<FinalQuotation>(finalQuotation);
            
            _logger.LogInformation(finalQuotations.CustomerName + " " + finalQuotations.CustomerEmail + " " + finalQuotations.CustomerPhone + " " + (finalQuotations.Products.Count).ToString());
            _finalQuotationRepo.Add(finalQuotations);
            return finalQuotation;

        }
    }
}    

