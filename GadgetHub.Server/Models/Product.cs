using System.ComponentModel.DataAnnotations;

namespace GadgetHub.Server.Models
{
    public class Product
    {
        [Key]
        public int ProductId { get; set; }
        [Required]
        public string ProductName { get; set; }
        [Required]
        public string ProductDescription { get; set; }
        [Required]
        public string productPicture { get; set; }

        public ProductMapping ProductMapping { get; set; }
    }
}
