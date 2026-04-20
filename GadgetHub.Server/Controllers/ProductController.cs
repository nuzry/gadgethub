using AutoMapper;
using GadgetHub.Server.Data;
using GadgetHub.Server.DTOs;
using GadgetHub.Server.Models;
using GadgetHub.Server.Repository;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace GadgetHub.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductController : ControllerBase
    {
        private AppDbContext context;
        private IMapper mapper;
        public ProductController(AppDbContext context, IMapper mapper)
        {
            this.context = context;
            this.mapper = mapper;
        }

        [HttpPost("insertProduct")]
        public ActionResult InsertProduct(ProductDTO productDto)
        {
            var product = new Product
            {
                ProductName = productDto.ProductName,
                ProductDescription = productDto.ProductDescription,
                productPicture = productDto.productPicture
            };

            if (product == null)
            {
                return BadRequest(new { message = "Product cannot be null" });
            }

            context.Products.Add(product);
            context.SaveChanges();

            var dto = mapper.Map<ProductDTO>(product);
            return Ok(new { message = "Product inserted successfully", data = dto });
        }

        [HttpGet("getAllProducts")]
        public ActionResult GetAllProducts(ProductRepo productRepo)
        {
            var products = productRepo.GetAll();
            if (products == null || !products.Any())
            {
                return NotFound(new { message = "No products found." });
            }

            var dtos = mapper.Map<List<ProductDTO>>(products);
            return Ok(dtos);
        }

        [HttpGet("getProductById/{id}")]
        public ActionResult GetProductByID(int id, ProductRepo productRepo)
        {
            var product = productRepo.Get(id);
            if (product == null)
            {
                return BadRequest(new { message = "Product not found." });
            }

            var dto = mapper.Map<ProductDTO>(product);
            return Ok(dto);
        }

        [HttpPut("updateProduct/{id}")]
        public ActionResult UpdateProduct(int id, ProductWriteDTO productWriteDTO, ProductRepo productRepo)
        {
            var product = productRepo.Get(id);
            if (product == null)
            {
                return NotFound(new { message = "Product not found." });
            }

            mapper.Map(productWriteDTO, product);
            productRepo.Update(product);

            var dto = mapper.Map<ProductDTO>(product);
            return Ok(new { message = "The Product got Updated", data = dto });
        }

        [HttpDelete("deleteProduct/{id}")]
        public ActionResult DeleteProduct(int id)
        {
            var product = context.Products.Find(id);
            if (product == null)
            {
                return NotFound(new { message = "Product not found." });
            }

            context.Products.Remove(product);
            context.SaveChanges();
            return Ok(new { message = "Product deleted successfully." });
        }
    }
}
