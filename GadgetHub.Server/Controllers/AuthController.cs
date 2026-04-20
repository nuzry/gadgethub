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
    public class AuthController : ControllerBase
    {
        private CustomerRepo _customerRepo;
        private IMapper _mapper;
        private AppDbContext _context;
        public AuthController(IMapper mapper, CustomerRepo customerRepo, AppDbContext context)
        {
            _mapper = mapper;
            _customerRepo = customerRepo;
            _context = context;
        }

        [HttpPost("Register")]
        public ActionResult CreateCustomer(CustomerRegisterDTO customerRegisterDTO)
        {
            if (_context.Customers.Any(c => c.CustomerEmail == customerRegisterDTO.CustomerEmail))
            {
                return Unauthorized(new { message = "Customer with this email already exists." });
            }
            var customer = new Customer
            {
                CustomerName = customerRegisterDTO.CustomerName,
                CustomerEmail = customerRegisterDTO.CustomerEmail,
                CustomerAddress = customerRegisterDTO.CustomerAddress,
                CustomerPhone = customerRegisterDTO.CustomerPhone,
                //hashed password
                CustomerPassword = BCrypt.Net.BCrypt.HashPassword(customerRegisterDTO.CustomerPassword)
            };

            _customerRepo.Add(customer);
            return Ok(new { message = "Customer registered successfully." });
        }

        [HttpPost("Login")]
        public ActionResult LoginCustomer(CustomerLoginDTO customerLoginDTO)
        {
            var customer = _context.Customers.FirstOrDefault(c => c.CustomerEmail == customerLoginDTO.CustomerEmail);
            if (customer == null || !BCrypt.Net.BCrypt.Verify(customerLoginDTO.CustomerPassword, customer.CustomerPassword))
            {
                return Unauthorized(new { message = "Invalid email or password." });
            }

            // Include customerId in the response
            return Ok(new
            {
                message = "Login Successful",
                customerId = customer.CustomerId,
            });
        }

        [HttpGet("GetCustomerByID{id}")]
        public ActionResult GetCustomerById(int id)
        {
            var customer = _customerRepo.GetById(id);
            if (customer == null)
            {
                return NotFound(new { message = "Customer not found." });
            }
            return Ok(_mapper.Map<CustomerDTO>(customer));
            {

            }
        }

        [HttpGet("GetAllCustomers")]
        public ActionResult GetAllCusstomers()
        {
            var customers = _customerRepo.GetAll();
            if (customers == null || !customers.Any())
            {
                return NotFound(new { message = "No customers found." });
            }
            return Ok(_mapper.Map<List<CustomerDTO>>(customers));
        }

        [HttpPut("UpdateCustomer{id}")]
        public ActionResult UpdateCustomer(CustomerWriteDTO customerWriteDTO, int id)
        {
            var customer = _customerRepo.GetById(id);
            if (customer == null)
            {
                return BadRequest(new { message = "Failed to update customer." });
            }
            _mapper.Map(customerWriteDTO, customer);
            if(_customerRepo.Update(customer))
            {
                return Ok(new { message = "Customer updated successfully." });
            }
            return BadRequest(new { message = "Failed to update customer." });

        }

        [HttpDelete("DeleteCustomer{id}")]
        public ActionResult DeleteCustomer(int id)
        {
            var customer = _customerRepo.GetById(id);
            if(customer == null)
            {
                return NotFound(new { message = "Customer not found." });
            }
            _customerRepo.Delete(customer);
            return Ok(new { message = "Customer deleted successfully." });
        }

    }
}
