using GadgetHub.Server.Data;
using GadgetHub.Server.Models;

namespace GadgetHub.Server.Repository
{
    public class CustomerRepo
    {
        private AppDbContext context;
        public CustomerRepo(AppDbContext context)
        {
            this.context = context;
        }

        public bool Save()
        {
            int count = context.SaveChanges();
            return count > 0;
        }

        public bool Add(Customer customer)
        {
            if (customer != null)
            {
                context.Customers.Add(customer);
                return Save();
            }
            return false;
        }

        public bool Update(Customer customer)
        {
            if (customer != null)
            {
                var existingEntity = context.Customers.Find(customer.CustomerId);
                if (existingEntity != null)
                {
                    // Manually assign properties except CustomerPassword
                    existingEntity.CustomerName = customer.CustomerName;
                    existingEntity.CustomerEmail = customer.CustomerEmail;
                    existingEntity.CustomerPhone = customer.CustomerPhone;
                    // Do not update CustomerPassword here

                    return Save();
                }
            }
            return false;
        }

        public bool Delete(Customer customer)
        {
            if (customer != null)
            {
                context.Customers.Remove(customer);
                return Save();
            }
            return false;
        }
        public List<Customer> GetAll()
        {
            return context.Customers.ToList();
        }
        public Customer GetById(int id)
        {
            return context.Customers.Find(id);
        }
    }
}
