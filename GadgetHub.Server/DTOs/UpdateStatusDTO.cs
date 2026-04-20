using System.ComponentModel.DataAnnotations;

namespace GadgetHub.Server.DTOs
{
    public class UpdateStatusDTO
    {
        [Required]
        public string Status { get; set; }
    }
}
