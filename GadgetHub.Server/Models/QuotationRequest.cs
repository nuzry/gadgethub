using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace GadgetHub.Server.Models
{
    public class QuotationRequest
    {
        [Key]
        public int QuotationRequestId { get; set; }

        [Required]
        public string Status { get; set; } = "Pending";

        [ForeignKey("CustomerId")]
        public Customer Customer { get; set; }
        public int CustomerId { get; set; }

        public List<ProductRequestInfo> Products { get; set; } = new List<ProductRequestInfo>();

        public List<QuotationResponse> QuotationResponses { get; set; } = new List<QuotationResponse>();


    }
}
