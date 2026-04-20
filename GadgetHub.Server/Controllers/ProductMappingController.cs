using AutoMapper;
using GadgetHub.Server.DTOs;
using GadgetHub.Server.Models;
using GadgetHub.Server.Repository;
using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;
using System.Linq;

[Route("api/[controller]")]
[ApiController]
public class ProductMappingController : ControllerBase
{
    private readonly ProductMappingRepo repo;
    private readonly IMapper mapper;

    public ProductMappingController(ProductMappingRepo repo, IMapper mapper)
    {
        this.repo = repo;
        this.mapper = mapper;
    }

    [HttpGet("GetById/{id}")]
    public ActionResult<ProductMappingDTO> GetById(int id)
    {
        var mappings = repo.GetById(id);
        if (mappings == null)
            return NotFound(new { message = "Product didn't exist" });

        var dto = mapper.Map<ProductMappingDTO>(mappings);
        return Ok(dto);
    }

    [HttpPost("mapProduct")]
    public ActionResult MapProduct(ProductMappingDTO mapping)
    {
        var entity = mapper.Map<ProductMapping>(mapping);
        if (entity == null)
            return BadRequest(new { message = "Product mappings didn't get added" });

        repo.Add(entity);
        var dto = mapper.Map<ProductMappingDTO>(entity);
        return Ok(new { message = "Product Mappings got added successfully", data = dto });
    }

    [HttpGet("GetAllMappings")]
    public ActionResult<IEnumerable<ProductMappingDTO>> GetAll()
    {
        var allMappings = repo.GetAll().ToList();
        if (!allMappings.Any())
            return NotFound(new { message = "No mappings found" });

        var dtos = mapper.Map<List<ProductMappingDTO>>(allMappings);
        return Ok(dtos);
    }

    [HttpPut("UpdateMapping/{id}")]
    public ActionResult UpdateMapping([FromRoute] int id, ProductMappingDTO mapping)
    {
        var current = repo.GetById(id);
        if (current == null)
            return BadRequest(new { message = "Mapping not found" });

        var updatedEntity = mapper.Map(mapping, current);
        repo.Update(updatedEntity);

        var dto = mapper.Map<ProductMappingDTO>(updatedEntity);
        return Ok(new { message = "Mapping updated successfully", data = dto });
    }

    [HttpDelete("DeleteMapping/{id}")]
    public ActionResult DeleteMapping(int id)
    {
        var mapping = repo.GetById(id);
        if (mapping == null)
            return NotFound(new { message = "Mapping was not found" });

        repo.Delete(mapping);
        return Ok(new { message = "Mapping got deleted" });
    }
}
