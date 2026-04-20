using AutoMapper;
using GadgetHub.Server.DTOs;
using GadgetHub.Server.Models;

namespace GadgetHub.Server.Profiles
{
    public class QuotationRequestProfile : Profile
    {
        public QuotationRequestProfile() 
        {
            CreateMap<QuotationRequestDTO, QuotationRequest>();
            CreateMap<QuotationRequest, QuotationRequestDTO>();
            CreateMap<ProductRequestInfoDto, ProductRequestInfo>();
            CreateMap<ProductRequestInfo, ProductRequestInfoDto>();
        }
    }
}
