using System.ComponentModel.DataAnnotations;

namespace GadgetHub.Server.DTOs
{
    public class CustomerLoginDTO
    {
        [Required]
        public string CustomerEmail { get; set; }
        [Required]
        public string CustomerPassword { get; set; }
    }
}
