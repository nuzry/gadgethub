using GadgetHub.Server.Models;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

public class FinalQuotation
{
    [Key]
    public int FinalQuotationId { get; set; }

    [Required]
    public int CustomerId { get; set; }

    [Required]
    public int QuotationRequestId { get; set; }

    [Required]
    public string CustomerName { get; set; }

    [Required]
    public string CustomerEmail { get; set; }

    [Required]
    public string CustomerPhone { get; set; }

    [Required]
    public string ShippingAddress { get; set; }

    [Required]
    public DateOnly ShippingDate { get; set; }

    [Required]
    public string status { get; set; } = "Quotation Pending";

    public List<FinalQuoteProductInfo> Products { get; set; } = new List<FinalQuoteProductInfo>();
}
