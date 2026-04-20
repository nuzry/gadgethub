using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace GadgetHub.Server.Models
{
    public class ProductQuoteInfo
    {
        [Key]
        public int ProductQuoteInfoId { get; set; }

        [Required]
        public int ProductId { get; set; }

        [Required]
        [Range(0, double.MaxValue, ErrorMessage = "Price cannot be negative.")]
        public decimal Price { get; set; }

        [Required]
        [Range(0, int.MaxValue, ErrorMessage = "Stock cannot be negative.")]
        public int Stock { get; set; }

        [Required]
        public int QuotationResponseId { get; set; }

        [ForeignKey("QuotationResponseId")]
        public QuotationResponse QuotationResponse { get; set; }
    }
}
