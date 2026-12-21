using System;
using Volo.Abp.Application.Dtos;

namespace SmartPantry.PantryItems;

public class PantryItemDto : AuditedEntityDto<Guid>
{
    public Guid IdPropietario { get; set; }
    public string NombreProducto { get; set; } = string.Empty;
    public EstadoPantryItem Estado { get; set; }
    public DateTime? FechaVencimiento { get; set; }
    public int? Cantidad { get; set; }
    public string? Unidad { get; set; }
    public string? Nota { get; set; } // RF-14
}
