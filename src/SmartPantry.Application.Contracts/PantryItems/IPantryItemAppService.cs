using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using Volo.Abp.Application.Dtos;
using Volo.Abp.Application.Services;

namespace SmartPantry.PantryItems;

public interface IPantryItemAppService :
    ICrudAppService<
        PantryItemDto,
        Guid,
        PagedAndSortedResultRequestDto,
        CreateUpdatePantryItemDto>
{
    Task<PantryItemDto> ActualizarEstadoAsync(Guid id, EstadoPantryItem estado);
    Task<PantryItemDto> ActualizarFechaVencimientoAsync(Guid id, DateTime fechaVencimiento);
    Task<PantryItemDto> ActualizarCantidadAsync(Guid id, int cantidad);
    Task<PantryItemDto> ActualizarUnidadAsync(Guid id, string unidad);
    Task<PantryItemDto> ActualizarNotaAsync(Guid id, string? nota); // RF-14
    Task<List<PantryItemDto>> ListarPorNombreAsync(string nombreProducto);
    Task<List<PantryItemDto>> ListarProximosAVencerAsync(int umbralDias = 3);
    Task EliminarItemAsync(Guid id);
}