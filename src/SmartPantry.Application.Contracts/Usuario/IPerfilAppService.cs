using Volo.Abp.Application.Services;
using System.Threading.Tasks;

namespace SmartPantry.Usuario;

public interface IPerfilAppService: IApplicationService
{
    //Metodos para obtener y actualizar el perfil de usuario
    Task<PerfilDto> GetPerfilAsync();
    Task<PerfilDto> UpdatePerfilAsync(ActualizarPerfilDto input);
}
