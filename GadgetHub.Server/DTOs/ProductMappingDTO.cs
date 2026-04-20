using System.ComponentModel.DataAnnotations;

namespace GadgetHub.Server.DTOs
{
    public class ProductMappingDTO
    {
        public int ProductId { get; set; }
        [Required]
        public int TechWorldProductId { get; set; }

        [Required]
        public int ElectroComProductId { get; set; }

        [Required]
        public int GadgetCentralProductId { get; set; }
    }
}
