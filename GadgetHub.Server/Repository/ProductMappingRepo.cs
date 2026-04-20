using GadgetHub.Server.Data;
using GadgetHub.Server.Models;

namespace GadgetHub.Server.Repository
{
    public class ProductMappingRepo
    {
        private AppDbContext context;
        public ProductMappingRepo(AppDbContext context)
        {
            this.context = context;
        }

        public bool Save()
        {
            int count = context.SaveChanges();
            return count > 0;
        }

        public bool Add(ProductMapping productMapping)
        {
            context.productMappings.Add(productMapping);
            return Save();
        }
        public bool Update(ProductMapping productMapping)
        {
            if (productMapping != null)
            {
                var ExistingProductMapping = context.productMappings.Find(productMapping.ProductId);
                if (ExistingProductMapping != null)
                {
                    ExistingProductMapping.TechWorldProductId = productMapping.TechWorldProductId;
                    ExistingProductMapping.ElectroComProductId = productMapping.ElectroComProductId;
                    ExistingProductMapping.GadgetCentralProductId = productMapping.GadgetCentralProductId;
                    return Save();
                }
            }
            return false;
        }

        public bool Delete(ProductMapping productMapping)
        {
            if (productMapping != null)
            {
                context.productMappings.Remove(productMapping);
                return Save();
            }
            return false;
        }

        public ProductMapping GetById(int id)
        {
            return context.productMappings.Find(id);
        }

        public List<ProductMapping> GetAll()
        {
            return context.productMappings.ToList();
        }
    }
}
