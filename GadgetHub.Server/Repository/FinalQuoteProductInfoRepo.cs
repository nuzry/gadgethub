using GadgetHub.Server.Data;
using GadgetHub.Server.Models;

namespace GadgetHub.Server.Repository
{
    public class FinalQuoteProductInfoRepo
    {
        private AppDbContext context;

        public FinalQuoteProductInfoRepo(AppDbContext context)
        {
            this.context = context;
        }

        public bool Save()
        {
            int count = context.SaveChanges();
            return count > 0;
        }

        public bool Add(FinalQuoteProductInfo finalQuoteProductInfo)
        {
            if (finalQuoteProductInfo != null)
            {
                context.FinalQuoteProductInfos.Add(finalQuoteProductInfo);
                return Save();
            }
            return false;
        }

        public bool Update(FinalQuoteProductInfo finalQuoteProductInfo)
        {
            if (finalQuoteProductInfo != null)
            {
                context.FinalQuoteProductInfos.Update(finalQuoteProductInfo);
                return Save();
            }
            return false;
        }

        public bool Delete(FinalQuoteProductInfo finalQuoteProductInfo)
        {
            if (finalQuoteProductInfo != null)
            {
                context.FinalQuoteProductInfos.Remove(finalQuoteProductInfo);
                return Save();
            }
            return false;
        }

        public List<FinalQuoteProductInfo> GetAll()
        {
            return context.FinalQuoteProductInfos.ToList();
        }

        public FinalQuoteProductInfo GetById(int id)
        {
            return context.FinalQuoteProductInfos.FirstOrDefault(f => f.FinalQuoteProductInfoId == id);
        }
    }
}
