using System;
using System.Collections.Generic;
using System.Text;
using System.Threading.Tasks;
using Volo.Abp.Application.Services;

namespace SmartPantry.Acceso;

public interface IAccesoAppService: IApplicationService
{
    Task<ResultadoRegistroDto> RegistrarAsync(RegistrarUsuarioDto input);
    Task<ResultadoRegistroDto> GetSesionActualAsync();
}
