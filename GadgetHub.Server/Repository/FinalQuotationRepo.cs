using GadgetHub.Server.Data;
using GadgetHub.Server.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;

namespace GadgetHub.Server.Repository
{
    public class FinalQuotationRepo
    {
        private AppDbContext context;
        private ILogger<FinalQuotationRepo> _logger;
        public FinalQuotationRepo(AppDbContext context,ILogger<FinalQuotationRepo> logger)
        {
            this.context = context;
            _logger = logger;
        }

        public bool Save()
        {
            int count = context.SaveChanges();
            return count > 0;
        }

        public bool Add(FinalQuotation finalQuotation)
        {
            _logger.LogInformation("the code came here and access the db ");
            _logger.LogInformation(finalQuotation.CustomerName + "\n" + finalQuotation.CustomerEmail + "\n" + finalQuotation.CustomerPhone + "\n" + finalQuotation.FinalQuotationId.ToString());

            if (finalQuotation != null)
            {
                context.FinalQuotations.Add(finalQuotation);
                return Save();
            }
            return false;
        }

        public bool Update(FinalQuotation finalQuotation)
        {
            if (finalQuotation == null)
                return false;

            context.Entry(finalQuotation).State = EntityState.Modified;
            return Save();
        }


        public bool Delete(FinalQuotation finalQuotation)
        {
            if (finalQuotation != null)
            {
                context.FinalQuotations.Remove(finalQuotation);
                return Save();
            }
            return false;
        }

        public List<FinalQuotation> GetAll()
        {
            return context.FinalQuotations
                .Include(fq => fq.Products)
                .ToList();
        }

        public FinalQuotation GetById(int id)
        {
            return context.FinalQuotations
                .Include(fq => fq.Products)
                .FirstOrDefault(fq => fq.FinalQuotationId == id);
        }
    }
}
