using System;
using System.ComponentModel.DataAnnotations;

namespace SmartPantry.Products;

public class CreateUpdateProductDto
{
    [Required]
    [StringLength(50)]
    public string Barcode { get; set; } = string.Empty;
    [Required]
    [StringLength(128)]
    public string Name { get; set; } = string.Empty;
    [Required]
    [StringLength(128)]
    public string Brand { get; set; } = string.Empty;
    [Required]
    [StringLength(128)]
    public string Quantity { get; set; } = string.Empty;
    [StringLength(256)]
    public string? ImageUrl { get; set; }
    [Required]
    [StringLength(256)]
    public string Nutrients { get; set; } = string.Empty;
    [StringLength(256)]
    public string? Categorias { get; set; }
    [StringLength(256)]
    public string? Ingredientes { get; set; }
    [StringLength(256)]
    public string? Alergenos { get; set; }
    [StringLength(5)]
    public string? NutriScore { get; set; }
    [Range(1, 4)]
    public int? NovaGroup { get; set; }
}
