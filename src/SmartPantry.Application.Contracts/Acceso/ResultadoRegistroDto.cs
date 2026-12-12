using System;
using System.Collections.Generic;
using System.Reflection.Metadata;
using System.Text;
using Volo.Abp.Application.Dtos;

namespace SmartPantry.Acceso;
public class ResultadoRegistroDto: EntityDto<Guid>
{
    //Atributos del resultado del registro de usuario
    public string NombreUsuario { get; set; } = string.Empty;
    public string CorreoElectronico { get; set; } = string.Empty;
    public string NombreVisible { get; set; } = string.Empty;
}