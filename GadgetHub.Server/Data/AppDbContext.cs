using Microsoft.EntityFrameworkCore;
using System.Reflection.Emit;
using GadgetHub.Server.Models;

namespace GadgetHub.Server.Data
{
    public class AppDbContext : DbContext
        {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<QuotationRequest> QuotationRequests { get; set; }
        public DbSet<QuotationResponse> QuotationResponses { get; set; }
        public DbSet<ProductRequestInfo> ProductRequestInfos { get; set; }
        public DbSet<ProductQuoteInfo> ProductQuoteInfos { get; set; }
        public DbSet<FinalQuotation> FinalQuotations { get; set; }
        public DbSet<FinalQuoteProductInfo> FinalQuoteProductInfos { get; set; }
        public DbSet<Customer> Customers { get; set; }
        public DbSet<Product> Products { get; set; }
        public DbSet<ProductMapping> productMappings { get; set; }
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {

            modelBuilder.Entity<QuotationRequest>()
                .HasMany(c => c.QuotationResponses)
                .WithOne(q => q.QuotationRequest)
                .HasForeignKey(q => q.QuotationRequestId);

            //modelBuilder.Entity<QuotationResponse>()
            //    .HasOne(qr => qr.FinalQuotation)
            //    .WithOne(fq => fq.QuotationResponse)
            //    .HasForeignKey<FinalQuotation>(fq => fq.QuotationResponseId);


            modelBuilder.Entity<Customer>()
                .HasMany(c => c.QuotationRequests)
                .WithOne(q => q.Customer)
                .HasForeignKey(q => q.CustomerId);

            modelBuilder.Entity<Product>()
                .HasOne(pm => pm.ProductMapping)
                .WithOne(pm => pm.Product)
                .HasForeignKey<ProductMapping>(pm => pm.ProductId);


        }




    }


}
