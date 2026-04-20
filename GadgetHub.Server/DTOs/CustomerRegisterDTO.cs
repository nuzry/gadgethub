using System.ComponentModel.DataAnnotations;

namespace GadgetHub.Server.DTOs
{
    public class CustomerRegisterDTO
    {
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
