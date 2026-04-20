using GadgetHub.Server.Data;
using GadgetHub.Server.Models;

namespace GadgetHub.Server.Repository
{
    public class ProductRepo
    {
        private AppDbContext _context;
        public ProductRepo(AppDbContext context)
        {
            _context = context;
        }

        public bool Save()
        {
            return _context.SaveChanges() > 0;
        }

        public bool Add(Product product)
        {
            if (product != null)
            {
                _context.Products.Add(product);
                return Save();
            }
            return false;
        }

        public bool Update(Product product)
        {
            if (product != null)
            {
                _context.Products.Update(product);
                return Save();
            }
            return false;
        }

        public bool Delete(Product product)
        {
            if (product != null)
            {
                _context.Products.Remove(product);
                return Save();
            }
            return false;
        }
        public Product Get(int id)
        {
            return _context.Products.Find(id);

        }
        public List<Product> GetAll()
        {
            return _context.Products.ToList();
        }
    }
    }