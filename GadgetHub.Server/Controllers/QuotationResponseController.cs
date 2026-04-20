using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using GadgetHub.Server.DTOs;
using GadgetHub.Server.Models;
using GadgetHub.Server.Repository;
using GadgetHub.Server.Service;

namespace GadgetHub.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class QuotationResponseController : Controller
    {
        private IMapper _mapper;
        private QuotationResponseRepo _quotationResponseRepo;
        private ProductMappingRepo _productMappingRepo;
        private FinalQuotationService _finalQuotationService;
        private readonly ILogger<QuotationResponseController> _logger;


        public QuotationResponseController(IMapper mapper, 
        QuotationResponseRepo quotationResponseRepo, 
        ProductMappingRepo productMappingRepo,
        FinalQuotationService finalQuotationService,
        ILogger<QuotationResponseController> logger)
        {
            _mapper = mapper;
            _productMappingRepo = productMappingRepo;
            _quotationResponseRepo = quotationResponseRepo;
            _finalQuotationService = finalQuotationService;
            _logger = logger;
        }

        [HttpPost]
        public async Task<ActionResult> CreateQuotationResponse(QuotationResponseDTO quotationResponseDto)
        {
            if (quotationResponseDto == null || !ModelState.IsValid)
                return BadRequest();

            int distributorId = quotationResponseDto.DistributorId;

            foreach (var productDto in quotationResponseDto.Products)
            {
                int distributorProductId = productDto.ProductId;

                // Search all mappings and find the one that matches the distributor's ID
                var allMappings = _productMappingRepo.GetAll();
                var matchingMapping = allMappings.FirstOrDefault(pm =>
                    (distributorId == 1 && pm.TechWorldProductId == distributorProductId) ||
                    (distributorId == 2 && pm.ElectroComProductId == distributorProductId) ||
                    (distributorId == 3 && pm.GadgetCentralProductId == distributorProductId)
                );

                if (matchingMapping == null)
                    return BadRequest(new { message = $"No mapping found for ProductId {distributorProductId} from distributor {distributorId}" });

                // Reset to internal ProductId
                productDto.ProductId = matchingMapping.ProductId;
            }

            quotationResponseDto.QuotationRequestId = quotationResponseDto.GadgethubQuotationRequestId;
            var quotationResponse = _mapper.Map<QuotationResponse>(quotationResponseDto);

            foreach (var product in quotationResponse.Products)
            {
                product.QuotationResponse = quotationResponse;
            }

            if (_quotationResponseRepo.Add(quotationResponse))
            {
                _logger.LogInformation("this line executed in quotationresponse");
                await _finalQuotationService.GenerateFinalQuotationAsync(quotationResponseDto.QuotationRequestId);
                return CreatedAtAction(nameof(GetQuotationResponseById),
                    new { id = quotationResponse.QuotationResponseId },
                    quotationResponseDto);
            }

            return BadRequest();

            
        }

        [HttpGet]
        public ActionResult GetAllQuotationResponses()
        {
            var quotationResponses = _quotationResponseRepo.GetAll();
            return Ok(_mapper.Map<List<QuotationResponseDTO>>(quotationResponses));
        }

        [HttpGet("{id}")]
        public ActionResult GetQuotationResponseById(int id)
        {
            var quotationResponse = _quotationResponseRepo.GetById(id);
            if (quotationResponse == null)
            {
                return NotFound();
            }
            return Ok(_mapper.Map<QuotationResponseDTO>(quotationResponse));
        }
        
        [HttpDelete("{id}")]
        public ActionResult DeleteQuotationResponse(int id)
        {
            var quotationResponse = _quotationResponseRepo.GetById(id);
            if (quotationResponse == null)
            {
                return NotFound();
            }
            if (_quotationResponseRepo.Delete(quotationResponse))
            {
                return NoContent();
            }
            return BadRequest();
        }

        [HttpPut("{id}")]
        public ActionResult UpdateQuotationResponse(int id, QuotationResponseDTO quotationResponseDto)
        {
            if (quotationResponseDto == null || !ModelState.IsValid)
            {
                return BadRequest();
            }
            var existingQuotationResponse = _quotationResponseRepo.GetById(id);
            if (existingQuotationResponse == null)
            {
                return NotFound();
            }
            var quotationResponse = _mapper.Map<QuotationResponse>(quotationResponseDto);
            quotationResponse.QuotationResponseId = id; // Ensure the ID is set for update
            if (_quotationResponseRepo.Update(quotationResponse))
            {
                return Ok(new {message = "Product Got Updated"});
            }
            return BadRequest();
        }


    }
}
