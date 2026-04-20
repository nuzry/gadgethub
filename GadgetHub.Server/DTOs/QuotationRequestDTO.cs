using System.ComponentModel.DataAnnotations;

namespace GadgetHub.Server.DTOs
{
    public class QuotationRequestDTO
    {
        public int QuotationRequestId { get; set; }

        [Required]
        public int GadgethubQuotationRequestId { get; set; }

        public int CustomerId { get; set; }

        [Required]
        public string Status { get; set; } = "Pending"; //"Pending"

        [Required]
        public List<ProductRequestInfoDto> Products { get; set; } = new List<ProductRequestInfoDto>();
    }
    
    public class ProductRequestInfoDto
    {
        public int ProductRequestInfoId { get; set; }

        [Required]
        public int ProductId { get; set; }

        [Required]
        [Range(0, int.MaxValue, ErrorMessage = "Stock cannot be negative.")]
        public int Stock { get; set; }
    }
}
