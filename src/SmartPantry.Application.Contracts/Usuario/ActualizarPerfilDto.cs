using System.ComponentModel.DataAnnotations;

namespace SmartPantry.Usuario;

public class ActualizarPerfilDto
{
    //Atributos de la modificacion del perfil de usuario
    [Required]
    [StringLength(100)]
    public string NombreVisible { get; set; } = string.Empty;
    [Required]
    [StringLength(100)]
    [EmailAddress]
    public string CorreoElectronico { get; set; } = string.Empty;
    public string? FotoPerfil { get; set; } = string.Empty;
}
