using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using System;
using System.Threading.Tasks;
using Volo.Abp.Data;
using Volo.Abp.Identity;
using Volo.Abp.Users;

namespace SmartPantry.Usuario;

public class PerfilAppService: SmartPantryAppService, IPerfilAppService
{
    //Contructor
    private readonly IdentityUserManager _userManager;
    public PerfilAppService(IdentityUserManager userManager)
    {
        _userManager = userManager;
    }

    // Desarrollo del metodo para obtener el perfil del usuario
    [Authorize]
    public async Task<PerfilDto> GetPerfilAsync()
    {
        var usuario = await _userManager.GetByIdAsync(CurrentUser.GetId());
        return new PerfilDto
        {
            NombreUsuario = usuario.UserName ?? string.Empty,
            FotoPerfil = usuario.GetProperty<string>("FotoPerfil") ?? string.Empty,
            CorreoElectronico = usuario.Email!,
            NombreVisible = usuario.Name ?? string.Empty
        };
    }

    // Desarrollo del metodo para actualizar el perfil del usuario
    [Authorize]
    public async Task<PerfilDto> UpdatePerfilAsync(ActualizarPerfilDto input)
    {
        // Busca el usuario acual en base a su ID
        var usuario = await _userManager.GetByIdAsync(CurrentUser.GetId());

        // Actualiza los atributos del usuario con los valores proporcionados en el input
        usuario.Name = input.NombreVisible;
        usuario.SetProperty("FotoPerfil", input.FotoPerfil);

        // Verifica si el correo electronico ha cambiado y actualiza si es necesario
        if (!string.Equals(usuario.Email, input.CorreoElectronico, StringComparison.OrdinalIgnoreCase))
        {
            (await _userManager.SetEmailAsync(usuario, input.CorreoElectronico)).CheckErrors();
        }

        // Guarda los cambios en el usuario
        (await _userManager.UpdateAsync(usuario)).CheckErrors();

        // Devuelve un objeto PerfilDto con los datos actualizados del usuario
        return new PerfilDto
        {
            NombreUsuario = usuario.UserName ?? string.Empty,
            FotoPerfil = usuario.GetProperty<string>("FotoPerfil") ?? string.Empty,
            CorreoElectronico = usuario.Email!,
            NombreVisible = usuario.Name ?? string.Empty
        };
    }
}
