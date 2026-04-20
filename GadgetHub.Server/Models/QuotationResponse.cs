using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace GadgetHub.Server.Models
{
    public class QuotationResponse
    {
        [Key]
        public int QuotationResponseId { get; set; }

        [Required]
        public int QuotationRequestId { get; set; }

        [ForeignKey("QuotationRequestId")]
        public QuotationRequest QuotationRequest { get; set; }

        [Required]
        public int DistributorId { get; set; }

        [Required]
        public DateOnly ShippingDate { get; set; }

        [Required]
        public DateTime UpdatedAt { get; set; }

        public List<ProductQuoteInfo> Products { get; set; } = new List<ProductQuoteInfo>();

        //public FinalQuotation FinalQuotation { get; set; }
    }
}
