
using AutoMapper;
using GadgetHub.Server.DTOs;
using GadgetHub.Server.Models;
using GadgetHub.Server.Repository;
using GadgetHub.Server.Service;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;

namespace GadgetHub.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class FinalQuotationController : ControllerBase
    {
        private IMapper _mapper;
        private FinalQuotationRepo _finalQuotationRepo;
        private DistributorDispatchService _distributorDispatchService;
        private ILogger<FinalQuotationController> _logger;

        public FinalQuotationController(IMapper mapper, FinalQuotationRepo finalQuotationRepo, DistributorDispatchService distributorDispatchService, ILogger<FinalQuotationController> logger)
        {
            _mapper = mapper;
            _finalQuotationRepo = finalQuotationRepo;
            _distributorDispatchService = distributorDispatchService;
            _logger = logger;
        }

        [HttpGet]
        public ActionResult GetAllFinalQuotations()
        {
            var finalQuotations = _finalQuotationRepo.GetAll();
            return Ok(_mapper.Map<List<FinalQuotationDTO>>(finalQuotations));
        }

        [HttpGet("{id}")]
        public ActionResult GetFinalQuotations(int id)
        {
            var finalQuotations = _finalQuotationRepo.GetById(id);
            if (finalQuotations == null)
            {
                return NotFound();
            }
            return Ok(_mapper.Map<FinalQuotationDTO>(finalQuotations));
        }

        [HttpPost]
        public ActionResult CreateFinalQuotation(FinalQuotationDTO finalQuotationDto)
        {
            if (finalQuotationDto == null || !ModelState.IsValid)
            {
                return BadRequest();
            }
            var finalQuotation = _mapper.Map<FinalQuotation>(finalQuotationDto);
            if (_finalQuotationRepo.Add(finalQuotation))
            {
                return CreatedAtAction(nameof(GetFinalQuotations), new { id = finalQuotation.FinalQuotationId }, finalQuotationDto);
            }
            return BadRequest();
        }

        [HttpPut("{id}")]
        public async Task<ActionResult> UpdateFinalQuotation(int id, FinalQuotationDTO finalQuotationDto)
        {
            if (finalQuotationDto == null || !ModelState.IsValid)
                return BadRequest();

            var existingFinalQuotation = _finalQuotationRepo.GetById(id);
            if (existingFinalQuotation == null)
                return NotFound();

            // Check if status changed to "confirmed"
            bool isNewlyConfirmed =
                !string.Equals(existingFinalQuotation.status, "confirmed", StringComparison.OrdinalIgnoreCase) &&
                string.Equals(finalQuotationDto.status, "confirmed", StringComparison.OrdinalIgnoreCase);

            // ONLY update status (optional — if you want to reflect "confirmed" in original)
            existingFinalQuotation.status = finalQuotationDto.status;
            _finalQuotationRepo.Update(existingFinalQuotation);

            if (isNewlyConfirmed)
            {
                try
                {
                    // Create a brand new FinalQuotation and send to distributors
                    await _distributorDispatchService.CreateFinalQuotationAsync(finalQuotationDto);
                }
                catch (Exception ex)
                {
                    return StatusCode(502, $"Distributor dispatch failed: {ex.Message}");
                }
            }

            return NoContent();
        }




        [HttpDelete("{id}")]
        public ActionResult DeleteFinalQuotation(int id)
        {
            var finalQuotation = _finalQuotationRepo.GetById(id);
            if (finalQuotation == null)
            {
                return NotFound();
            }
            if (_finalQuotationRepo.Delete(finalQuotation))
            {
                return NoContent();
            }
            return BadRequest();

        }

        [HttpGet("GetByRequestId/{quotationRequestId}")]
        public ActionResult GetByQuotationRequestId(int quotationRequestId)
        {
            var finalQuotation = _finalQuotationRepo
                .GetAll()
                .FirstOrDefault(fq => fq.QuotationRequestId == quotationRequestId);

            if (finalQuotation == null)
            {
                return NotFound(new { message = "No final quotation found for the given quotation request ID." });
            }

            return Ok(_mapper.Map<FinalQuotationDTO>(finalQuotation));
        }

        [HttpPatch("{id}/status")]
        public IActionResult UpdateStatus(int id, [FromBody] UpdateStatusDTO statusDto)
        {
            
            var finalQuotation = _finalQuotationRepo.GetById(id);
            _logger.LogInformation(finalQuotation.ToString());
            if (finalQuotation == null)
                return NotFound();

            finalQuotation.status = statusDto.Status;

            if (_finalQuotationRepo.Update(finalQuotation))
                return NoContent();

            return BadRequest("Failed to update status.");
        }


    }
}
