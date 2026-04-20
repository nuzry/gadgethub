using AutoMapper;
using GadgetHub.Server.DTOs;
using GadgetHub.Server.Models;

namespace GadgetHub.Server.Profiles
{
    public class QuotationResponseProfile: Profile
    {
        public QuotationResponseProfile() 
        {
            CreateMap<ProductQuoteInfoDTO, ProductQuoteInfo>();
            CreateMap<ProductQuoteInfo, ProductQuoteInfoDTO>();
            CreateMap<QuotationResponseDTO, QuotationResponse>();
            CreateMap<QuotationResponse, QuotationResponseDTO>();
        }

    }
}
