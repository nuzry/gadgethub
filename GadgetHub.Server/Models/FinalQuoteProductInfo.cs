using System.ComponentModel.DataAnnotations;

namespace GadgetHub.Server.Models
{
    public class FinalQuoteProductInfo
    {
        [Key]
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
        public int Stock{ get; set; }
        [Required]
        public int DistributorId { get; set; }

        [Required]
        public int FinalQuotationId { get; set; } // Foreign key to FinalQuotation

        public FinalQuotation FinalQuotation { get; set; }


    }
}
