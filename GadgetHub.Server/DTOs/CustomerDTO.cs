using System.ComponentModel.DataAnnotations;

namespace GadgetHub.Server.DTOs
{
    public class CustomerDTO
    {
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
        public string CustomerPassword { get; set; }
    }

    public class CustomerWriteDTO
    {
        [Required]
        public string CustomerName { get; set; }
        [Required]
        public string CustomerEmail { get; set; }
        [Required]
        public string CustomerAddress { get; set; }
        [Required]
        public string CustomerPhone { get; set; }
        [Required]
        public string CustomerPassword { get; set; }
    }
}
