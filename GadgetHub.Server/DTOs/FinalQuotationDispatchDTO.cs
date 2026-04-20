namespace GadgetHub.Server.DTOs
{
    // New DTO for dispatching to distributors
    public class FinalQuotationDispatchDTO
    {
        public int GadgetHubFinalQuotationId { get; set; }
        public int CustomerId { get; set; }
        public int QuotationRequestId { get; set; }
        public string CustomerName { get; set; }
        public string CustomerEmail { get; set; }
        public string CustomerPhone { get; set; }
        public string ShippingAddress { get; set; }
        public DateOnly ShippingDate { get; set; }
        public string status { get; set; }

        public List<FinalQuoteProductInfoDTO> Products { get; set; }
    }

}
