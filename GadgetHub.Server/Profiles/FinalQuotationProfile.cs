using AutoMapper;
using GadgetHub.Server.DTOs;
using GadgetHub.Server.Models;

namespace GadgetHub.Server.Profiles
{
    public class FinalQuotationProfile : Profile
    {
        public FinalQuotationProfile() {
            CreateMap<FinalQuotation, FinalQuotationDTO>();
            CreateMap<FinalQuotationDTO, FinalQuotation>();
            CreateMap<FinalQuoteProductInfoDTO, FinalQuoteProductInfo>();
            CreateMap<FinalQuoteProductInfo, FinalQuoteProductInfoDTO>();

        }

    }
}
