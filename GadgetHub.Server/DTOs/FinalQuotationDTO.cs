using System.ComponentModel.DataAnnotations;

namespace GadgetHub.Server.DTOs
{
    public class FinalQuotationDTO
    {
        
        public int FinalQuotationId { get; set; }

        [Required]
        public int CustomerId { get; set; }

        [Required]
        public int QuotationRequestId { get; set; }

        [Required]
        public string CustomerName { get; set; }

        [Required]
        public string CustomerEmail { get; set; }

        [Required]
        public string CustomerPhone { get; set; }

        [Required]
        public List<FinalQuoteProductInfoDTO> Products { get; set; } = new List<FinalQuoteProductInfoDTO>();

        public string ShippingAddress { get; set; }

        [Required]
        public DateOnly ShippingDate { get; set; }

        [Required]
        public string status { get; set; } = "Quotation Sent"; //Qutation Sent, Shipped
    }

    public class FinalQuoteProductInfoDTO
    {
        public int FinalQuoteProductInfoId { get; set; }

        [Required]
        public int ProductId { get; set; }

        [Required]
        public string ProductName { get; set; }

        [Required]
        [Range(0, int.MaxValue, ErrorMessage = "Price cannot be negative")]
        public int Price { get; set; }

        [Required]
        [Range(0, int.MaxValue, ErrorMessage = "Stock cannot be negative")]
        public int Stock { get; set; }

        [Required]
        public int DistributorId { get; set; }
    }
}
