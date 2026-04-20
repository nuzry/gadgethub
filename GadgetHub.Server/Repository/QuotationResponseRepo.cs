using GadgetHub.Server.Data;
using GadgetHub.Server.Models;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;
using System.Text.Json;
namespace GadgetHub.Server.Repository
{
    public class QuotationResponseRepo
    {
        public AppDbContext context;
        public ILogger<QuotationResponseRepo> _logger;
        public QuotationResponseRepo(AppDbContext context, ILogger<QuotationResponseRepo> logger)
        {
            this.context = context;
            _logger = logger;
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
        public bool Add(QuotationResponse quotationResponse)
        {
            if (quotationResponse != null)
            {
                context.QuotationResponses.Add(quotationResponse);
                return Save();
            }
            return false;
        }
        public bool Update(QuotationResponse quotationResponse)
        {
            if (quotationResponse != null)
            {
                var existingEntity = context.QuotationResponses.Find(quotationResponse.QuotationResponseId);
                if (existingEntity != null)
                {
                    context.Entry(existingEntity).CurrentValues.SetValues(quotationResponse);
                    return Save();
                }
            }
            return false;
        }
        public bool Delete(QuotationResponse quotationResponse)
        {
            if (quotationResponse != null)
            {
                context.QuotationResponses.Remove(quotationResponse);
                return Save();
            }
            return false;
        }
        public List<QuotationResponse> GetAll()
        {
            return context.QuotationResponses.Include(q=>q.Products).ToList();
        }
        public QuotationResponse GetById(int id)
        {
            return context.QuotationResponses.Include(q => q.Products).FirstOrDefault(q => q.QuotationResponseId == id);
            
        }

        //getting all quotation responses by givern quotation request
        public List<QuotationResponse> GetAllById(int id)
        {
            var allResponses = context.QuotationResponses
                .Include(q => q.Products)
                .Where(q => q.QuotationRequestId == id)
                .ToList();

            foreach (var response in allResponses)
            {
                var responseid = response.QuotationResponseId;
                var requestedid = response.QuotationRequestId;
                var distribytrid = response.DistributorId;
                _logger.LogInformation(responseid.ToString() + " "+requestedid.ToString()+" "+distribytrid.ToString());
            }
            

            return allResponses;
        }

    }
}
