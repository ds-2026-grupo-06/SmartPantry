using System;
using System.Collections.Generic;
using System.Text;
using Volo.Abp.Application.Dtos;
using Volo.Abp.Uow;

namespace SmartPantry.Products.Barcode;
public class ExternalProductDto : EntityDto<Guid>
{
    public string Barcode { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string Brand { get; set; } = string.Empty;
    public string Quantity { get; set; } = string.Empty;
    public string? ImageUrl { get; set; }
    public string Nutrients { get;set; } = string.Empty;
    public string? Categorias { get; set; }
    public string? Ingredientes { get; set; }
    public string? Alergenos { get; set; }
    public string? NutriScore { get; set; }
    public int? NovaGroup { get; set; }
}

