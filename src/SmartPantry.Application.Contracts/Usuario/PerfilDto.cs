namespace SmartPantry.Usuario;

public class PerfilDto
{
    //Atributos del perfil de usuario
    public string NombreVisible { get; set; } = string.Empty;
    public string CorreoElectronico { get; set; } = string.Empty;
    public string? FotoPerfil { get; set; } = string.Empty;
    public string NombreUsuario { get; set; } = string.Empty; // Solo informativo, no se modifica
}
