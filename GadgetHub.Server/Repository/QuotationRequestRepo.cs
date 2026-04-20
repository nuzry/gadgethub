using GadgetHub.Server.Data;
using Microsoft.EntityFrameworkCore;
using System.Reflection.Metadata.Ecma335;
using GadgetHub.Server.Models;

namespace GadgetHub.Server.Repository
{
    public class QuotationRequestRepo
    {
        private AppDbContext context;
        public QuotationRequestRepo(AppDbContext context)
        {
            this.context = context;
        }

        public bool Save()
        {
            int count = context.SaveChanges();
            if (count > 0)
            {
                return true;
            }
            return false;
        }

        public bool Add(QuotationRequest quotationRequest)
        {
            if(quotationRequest != null)
            {
                context.QuotationRequests.Add(quotationRequest);
                return Save();
            }
            return false;
        }

        public bool Update(QuotationRequest quotationRequest)
        {
            if (quotationRequest != null)
            {
                var existingEntity = context.QuotationRequests.Find(quotationRequest.QuotationRequestId);
                if (existingEntity != null)
                {
                    context.Entry(existingEntity).CurrentValues.SetValues(quotationRequest);
                    return Save();
                }
            }
            return false;
        }

        public bool Delete(QuotationRequest quotationRequest)
        {
            if (quotationRequest != null)
            {
                context.QuotationRequests.Remove(quotationRequest);
                return Save();
            }
            return false;
        }

        public List<QuotationRequest> GetAll()
        {
            return context.QuotationRequests
                .Include(q => q.Products)
                .ToList();
        }


        public QuotationRequest GetById(int id)
        {
            return context.QuotationRequests
                .Include(q => q.Products)
                .Include(q => q.Customer)
                .FirstOrDefault(q => q.QuotationRequestId == id);
        }


    }
}
