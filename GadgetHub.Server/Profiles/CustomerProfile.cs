using AutoMapper;
using GadgetHub.Server.DTOs;
using GadgetHub.Server.Models;

namespace GadgetHub.Server.Profiles
{
    public class CustomerProfile : Profile
    {
        public CustomerProfile()
        {
            CreateMap<CustomerLoginDTO, Customer>();
            CreateMap<Customer, CustomerLoginDTO>();
            CreateMap<Customer, CustomerRegisterDTO>();
            CreateMap<CustomerRegisterDTO, Customer>();
            CreateMap<Customer, CustomerDTO>();
            CreateMap<CustomerDTO, Customer>();
            CreateMap<Customer, CustomerWriteDTO>();
            CreateMap<CustomerWriteDTO, Customer>();


        }
    }
}