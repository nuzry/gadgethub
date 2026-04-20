using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace GadgetHub.Server.Models
{
    public class ProductMapping
    {
        
        [ForeignKey("ProductId")]
        [Key]
        public int ProductId { get; set; }

        [Required]
        public int TechWorldProductId { get; set; } 

        [Required]
        public int ElectroComProductId { get; set; }

        [Required]
        public int GadgetCentralProductId { get; set; }


        public Product Product { get; set; }

    }
}
