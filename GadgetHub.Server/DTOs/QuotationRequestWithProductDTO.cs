namespace GadgetHub.Server.DTOs
{
    public class QuotationRequestWithProductDTO
    {
        public int QuotationRequestId { get; set; }
        public int CustomerId { get; set; }
        public string Status { get; set; }
        public List<ProductRequestWithProductDTO> Products { get; set; }
    }

    public class ProductRequestWithProductDTO
    {
        public int ProductId { get; set; }
        public string ProductName { get; set; }
        public string ProductPicture { get; set; }
        public int Stock { get; set; }
    }
}
