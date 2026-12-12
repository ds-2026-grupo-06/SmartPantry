using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text;
using Volo.Abp.Application.Dtos;

namespace SmartPantry.Acceso;

public class RegistrarUsuarioDto
{
    //Atributos del registro de usuario
    [Required]
    [StringLength(100)]
    public string NombreUsuario { get; set; } = string.Empty;

    [Required]
    [EmailAddress]
    public string CorreoElectronico { get; set; } = string.Empty;

    [Required]
    public string Contrasena { get; set; } = string.Empty;

    [Required]
    [StringLength(100)]
    public string NombreVisible { get; set; } = string.Empty;
}
