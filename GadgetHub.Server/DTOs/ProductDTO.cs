using System.ComponentModel.DataAnnotations;

namespace GadgetHub.Server.DTOs
{
    public class ProductDTO
    {
        public int ProductId { get; set; }
        [Required]
        public string ProductName { get; set; }
        [Required]
        public string ProductDescription { get; set; }
        [Required]
        public string productPicture { get; set; }
    }

    public class ProductWriteDTO
    {
        [Required]
        public string ProductName { get; set; }
        [Required]
        public string ProductDescription { get; set; }
        [Required]
        public string productPicture { get; set; }
    }
}
