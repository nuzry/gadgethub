using GadgetHub.Server.Data;
using GadgetHub.Server.Models;

namespace GadgetHub.Server.Repository
{
    public class ProductQuoteInfoRepo
    {
        private AppDbContext context;
        public ProductQuoteInfoRepo(AppDbContext context)
        {
            this.context = context;
        }
        public bool Save()
        {
            int count = context.SaveChanges();
            return count > 0;
        }
        public bool Add(ProductQuoteInfo productQuoteInfo)
        {
            if (productQuoteInfo != null)
            {
                context.ProductQuoteInfos.Add(productQuoteInfo);
                return Save();
            }
            return false;
        }
        public bool Update(ProductQuoteInfo productQuoteInfo)
        {
            if (productQuoteInfo != null)
            {
                context.ProductQuoteInfos.Update(productQuoteInfo);
                return Save();
            }
            return false;
        }
        public bool Delete(ProductQuoteInfo productQuoteInfo)
        {
            if (productQuoteInfo != null)
            {
                context.ProductQuoteInfos.Remove(productQuoteInfo);
                return Save();
            }
            return false;
        }
        public List<ProductQuoteInfo> GetAll()
        {
            return context.ProductQuoteInfos.ToList();
        }
        public ProductQuoteInfo GetById(int id)
        {
            return context.ProductQuoteInfos.FirstOrDefault(p => p.QuotationResponseId == id);
        }
    }
}
