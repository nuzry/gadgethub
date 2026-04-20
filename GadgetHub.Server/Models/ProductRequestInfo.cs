using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace GadgetHub.Server.Models
{
    public class ProductRequestInfo
    {
        [Key]
        public int ProductRequestInfoId { get; set; }

        [Required]
        public int ProductId { get; set; }

        [Required]
        [Range(0, int.MaxValue, ErrorMessage = "Stock cannot be negative.")]
        public int Stock { get; set; }

        [Required]
        public int QuotationRequestId { get; set; }

        [ForeignKey("QuotationRequestId")]
        public QuotationRequest QuotationRequest { get; set; }
    }
}
