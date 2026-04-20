using System.ComponentModel.DataAnnotations;

namespace GadgetHub.Server.DTOs
{
    public class QuotationResponseDTO
    {
        public int QuotationResponseId { get; set; }

        [Required]
        public int GadgethubQuotationRequestId { get; set; }

        [Required]
        public int DistributorId { get; set; } 

        [Required]
        public int QuotationRequestId { get; set; }

        [Required]
        public DateOnly ShippingDate { get; set; }

        [Required]
        public DateTime UpdatedAt { get; set; }

        [Required]
        public List<ProductQuoteInfoDTO> Products { get; set; } = new List<ProductQuoteInfoDTO>();
    }

    public class ProductQuoteInfoDTO
    {
        public int ProductQuoteInfoId { get; set; }

        [Required]
        public int ProductId { get; set; }

        [Required]
        [Range(0, double.MaxValue, ErrorMessage = "Price cannot be negative.")]
        public decimal Price { get; set; }

        [Required]
        [Range(0, int.MaxValue, ErrorMessage = "Stock cannot be negative.")]
        public int Stock { get; set; }
    }
}
