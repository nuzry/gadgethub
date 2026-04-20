using System.ComponentModel.DataAnnotations;

namespace GadgetHub.Server.Models
{
    public class Customer
    {
        [Key]
        public int CustomerId { get; set; }
        [Required]
        public string CustomerName { get; set; }
        [Required]
        public string CustomerEmail { get; set; }

        [Required]
        public string CustomerAddress { get; set; }

        [Required] 
        public string CustomerPhone { get; set; }    
        
        [Required]
        public string CustomerPassword{ get; set; }

        public List<QuotationRequest> QuotationRequests { get; set; } = new List<QuotationRequest>();

    }
}
