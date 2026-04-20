using AutoMapper;
using GadgetHub.Server.DTOs;
using GadgetHub.Server.Models;

namespace GadgetHub.Server.Profiles
{
    public class ProductMappingProfile:Profile
    {
        public ProductMappingProfile() 
        {
            CreateMap<ProductMappingDTO, ProductMapping>();
            CreateMap<ProductMapping,ProductMappingDTO>();
        }
    }
}
