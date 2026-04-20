using GadgetHub.Server.Data;
using GadgetHub.Server.Models;
namespace GadgetHub.Server.Repository
{
    public class ProductRequestInfoRepo
    {
        private AppDbContext context;
        public ProductRequestInfoRepo(AppDbContext context)
        {
            this.context = context;
        }
        public bool Save()
        {
            int count = context.SaveChanges();
            return count > 0;
        }
        public bool Add(ProductRequestInfo productRequestInfo)
        {
            if (productRequestInfo != null)
            {
                context.ProductRequestInfos.Add(productRequestInfo);
                return Save();
            }
            return false;
        }
        public bool Update(ProductRequestInfo productRequestInfo)
        {
            if (productRequestInfo != null)
            {
                context.ProductRequestInfos.Update(productRequestInfo);
                return Save();
            }
            return false;
        }
        public bool Delete(ProductRequestInfo productRequestInfo)
        {
            if (productRequestInfo != null)
            {
                context.ProductRequestInfos.Remove(productRequestInfo);
                return Save();
            }
            return false;
        }
        public List<ProductRequestInfo> GetAll()
        {
            return context.ProductRequestInfos.ToList();
        }
        public ProductRequestInfo GetById(int id)
        {
            return context.ProductRequestInfos.FirstOrDefault(p => p.ProductRequestInfoId == id);
        }
    }
}
