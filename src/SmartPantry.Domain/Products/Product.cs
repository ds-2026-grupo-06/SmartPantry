using System;
using Volo.Abp;
using Volo.Abp.Domain.Entities.Auditing;

namespace SmartPantry.Products;

public class Product : AuditedAggregateRoot<Guid>
{
    public string Barcode { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string Brand { get; set; } = string.Empty;
    public string Quantity { get; set; } = string.Empty;
    public string? ImageUrl { get; set; }
    public string Nutrients { get; set; } = string.Empty;
    public string? Categorias { get; set; }
    public string? Ingredientes { get; set; }
    public string? Alergenos { get; set; }
    public string? NutriScore { get; set; }
    public int? NovaGroup { get; set; }

    // Constructor sin parámetros (lo necesita el DataSeed y EF Core)
    public Product()
    {
    }

    // Constructor con ID y validaciones de negocio
    public Product(
        Guid id,
        string barcode,
        string name,
        string brand,
        string quantity,
        string? image_url,
        string nutrients,
        string? categorias,
        string? ingredientes,
        string? alergenos,
        string? nutriScore,
        int? novaGroup)
        : base(id)
    {
        Check.NotNullOrWhiteSpace(name, nameof(name));
        Check.NotNullOrWhiteSpace(brand, nameof(brand));

        if (novaGroup.HasValue && (novaGroup < 1 || novaGroup > 4))
        {
            throw new BusinessException("SmartPantry:NovaGroupInvalid")
                .WithData("Value", novaGroup);
        }

        Barcode = barcode?.Trim() ?? string.Empty;
        Name = name.Trim();
        Brand = brand.Trim();
        Quantity = quantity?.Trim() ?? string.Empty;
        ImageUrl = image_url?.Trim();
        Nutrients = nutrients?.Trim() ?? string.Empty;
        Categorias = categorias?.Trim();
        Ingredientes = ingredientes?.Trim();
        Alergenos = alergenos?.Trim();
        NutriScore = nutriScore?.Trim().ToUpperInvariant() ?? string.Empty;
        NovaGroup = novaGroup;
    }

    public void UpdateDetails(
        string name,
        string brand,
        string quantity,
        string? image_url,
        string nutrients,
        string? categorias,
        string? ingredientes,
        string? alergenos,
        string? nutriScore,
        int? novaGroup)
    {
        Check.NotNullOrWhiteSpace(name, nameof(name));
        Check.NotNullOrWhiteSpace(brand, nameof(brand));

        if (novaGroup.HasValue && (novaGroup < 1 || novaGroup > 4))
        {
            throw new BusinessException("SmartPantry:NovaGroupInvalid")
                .WithData("Value", novaGroup);
        }

        Name = name.Trim();
        Brand = brand.Trim();
        Quantity = quantity?.Trim() ?? string.Empty;
        ImageUrl = image_url?.Trim();
        Nutrients = nutrients?.Trim() ?? string.Empty;
        Categorias = categorias?.Trim();
        Ingredientes = ingredientes?.Trim();
        Alergenos = alergenos?.Trim();
        NutriScore = nutriScore?.Trim().ToUpperInvariant() ?? string.Empty;
        NovaGroup = novaGroup;
    }
}