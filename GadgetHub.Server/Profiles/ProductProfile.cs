using AutoMapper;
using GadgetHub.Server.DTOs;
using GadgetHub.Server.Models;

namespace GadgetHub.Server.Profiles
{
    public class ProductProfile:Profile
    {
        public ProductProfile()
        {
            CreateMap<Product, ProductDTO>();
            CreateMap<ProductDTO, Product>();
            CreateMap<ProductWriteDTO, Product>();
            CreateMap< Product, ProductWriteDTO>();



                
        }
    }
}
