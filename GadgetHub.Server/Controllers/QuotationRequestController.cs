using AutoMapper;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using GadgetHub.Server.DTOs;
using GadgetHub.Server.Models;
using GadgetHub.Server.Repository;

namespace GadgetHub.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class QuotationRequestController : ControllerBase
    {
        private IMapper _mapper;
        private QuotationRequestRepo _quotationRequestRepo;
        private HttpClient _httpClient;
        private ProductRequestInfoRepo _productRequestInfoRepo;
        private ProductMappingRepo _ProductMappingRepo;
        private ProductRepo _productRepo;
        public QuotationRequestController(IMapper mapper, 
            QuotationRequestRepo quotationRequestRepo, 
            HttpClient httpClient, 
            ProductRequestInfoRepo productRequestInfoRepo, 
            ProductMappingRepo productMappingRepo,
            ProductRepo productRepo
            )
        {
            _mapper = mapper;
            _quotationRequestRepo = quotationRequestRepo;
            _httpClient = httpClient;
            _productRequestInfoRepo = productRequestInfoRepo;
            _ProductMappingRepo = productMappingRepo;
            _productRepo = productRepo;

        }

        [HttpGet]
        public ActionResult GetAllQuotationRequests()
        {
            var quotationRequests = _quotationRequestRepo.GetAll();
            return Ok(_mapper.Map<List<QuotationRequestDTO>>(quotationRequests));
        }

        [HttpGet("{id}")]
        public ActionResult GetQuotationRequestById(int id)
        {
            var quotationRequest = _quotationRequestRepo.GetById(id);
            if (quotationRequest == null)
            {
                return NotFound();
            }
            return Ok(_mapper.Map<QuotationRequestDTO>(quotationRequest));
        }
        [HttpPost]
        public async Task<ActionResult> CreateQuotationRequestAsync(QuotationRequestDTO quotationRequestDTO)
        {
            if (quotationRequestDTO == null || !ModelState.IsValid)
                return BadRequest();

            var quotationRequest = _mapper.Map<QuotationRequest>(quotationRequestDTO);

            if (_quotationRequestRepo.Add(quotationRequest))
            {
                var generatedId = quotationRequest.QuotationRequestId;
                quotationRequestDTO.GadgethubQuotationRequestId = generatedId;

                //  Save original ProductIds and reference to DTO item
                var originalProductList = quotationRequestDTO.Products
                    .Select(p => new { Product = p, OriginalId = p.ProductId })
                    .ToList();

                //  Send to TechWorld
                foreach (var entry in originalProductList)
                {
                    var mapping = _ProductMappingRepo.GetById(entry.OriginalId);
                    if (mapping == null)
                        return BadRequest(new { message = $"No mapping found for ProductId {entry.OriginalId}" });

                    entry.Product.ProductId = mapping.TechWorldProductId;
                }

                var responseTechWorld = await _httpClient.PostAsJsonAsync("https://localhost:7021/api/QuotationRequest", quotationRequestDTO);

                //  Send to ElectroCom
                foreach (var entry in originalProductList)
                {
                    var mapping = _ProductMappingRepo.GetById(entry.OriginalId);
                    if (mapping == null)
                        return BadRequest(new { message = $"No mapping found for ProductId {entry.OriginalId}" });

                    entry.Product.ProductId = mapping.ElectroComProductId;
                }

                var responseElectroCom = await _httpClient.PostAsJsonAsync("https://localhost:7295/api/QuotationRequest", quotationRequestDTO);

                //  Send to GadgetCentral
                foreach (var entry in originalProductList)
                {
                    var mapping = _ProductMappingRepo.GetById(entry.OriginalId);
                    if (mapping == null)
                        return BadRequest(new { message = $"No mapping found for ProductId {entry.OriginalId}" });

                    entry.Product.ProductId = mapping.GadgetCentralProductId;
                }

                var responseGadgetCentral = await _httpClient.PostAsJsonAsync("https://localhost:7092/api/QuotationRequest", quotationRequestDTO);

                return Ok(new { message = "Quotation request sent to all distributors." });
            }

            return BadRequest(new { message = "Failed to create quotation request." });
        }




        [HttpDelete("{id}")]
        public ActionResult DeleteQuotationRequest(int id)
        {
            var quotationRequest = _quotationRequestRepo.GetById(id);
            if (quotationRequest == null)
            {
                return NotFound();
            }
            _quotationRequestRepo.Delete(quotationRequest);
            return Ok();
        }

        [HttpGet("CustomerRequests/{id}")]
        public ActionResult GetCustomerQuotationRequests(int id)
        {
            var quotationRequests = _quotationRequestRepo.GetAll()
                .Where(q => q.CustomerId == id)
                .ToList();

            if (!quotationRequests.Any())
                return NotFound(new { message = "No quotation requests found for this customer." });

            var quotationIds = quotationRequests.Select(q => q.QuotationRequestId).ToList();

            var productRequests = _productRequestInfoRepo.GetAll()
                .Where(p => quotationIds.Contains(p.QuotationRequestId))
                .ToList();

            var result = quotationRequests.Select(q => new QuotationRequestWithProductDTO
            {
                QuotationRequestId = q.QuotationRequestId,
                CustomerId = q.CustomerId,
                Status = q.Status,
                Products = productRequests
                    .Where(p => p.QuotationRequestId == q.QuotationRequestId)
                    .Select(p =>
                    {
                        var product = _productRepo.Get(p.ProductId);
                        return new ProductRequestWithProductDTO
                        {
                            ProductId = p.ProductId,
                            ProductName = product?.ProductName,
                            ProductPicture = product?.productPicture,
                            Stock = p.Stock
                        };
                    }).ToList()
            }).ToList();

            return Ok(result);
        }




    }
}