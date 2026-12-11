using Microsoft.AspNetCore.Authorization;
using System;
using System.Collections.Generic;
using System.Text;
using System.Linq;
using System.Threading.Tasks;
using Volo.Abp;
using Volo.Abp.Identity;
using Volo.Abp.Users;


namespace SmartPantry.Acceso;

public class AccesoAppService:SmartPantryAppService, IAccesoAppService
{
    private readonly IdentityUserManager _userManager;
    //Contructor 
    public AccesoAppService(IdentityUserManager userManager)
    {
        _userManager = userManager;
    }
    //Metodo para rgistra un usuario nuevo
    [AllowAnonymous]
    public async Task<ResultadoRegistroDto> RegistrarAsync(RegistrarUsuarioDto input)
    {
        // Revision de correo duplicado
        var correoActual = await _userManager.FindByEmailAsync(input.CorreoElectronico);
        if (correoActual != null)
        {
            throw new UserFriendlyException("El correo electronico ya esta registrado");
        }
        // Revision de nombre de usuario dublicado
        var nombreActual = await _userManager.FindByNameAsync(input.NombreUsuario);
        if (nombreActual != null)
        {
            throw new UserFriendlyException("El nombre de usuario ya esta en uso");
        }
        //Creacion del usuario
        var nuevoUsuario = new IdentityUser(GuidGenerator.Create(), input.NombreUsuario, input.CorreoElectronico);
        nuevoUsuario.Name = input.NombreVisible;

        // Validacion de contraseña
        var resultado = await _userManager.CreateAsync(nuevoUsuario, input.Contrasena);
        if (!resultado.Succeeded)
        {
            var mensajesError =  string.Join(", ", resultado.Errors.Select(e => e.Description));
            throw new UserFriendlyException(mensajesError);
        }
        // Asignacion de rol por defecto
        await _userManager.AddDefaultRolesAsync(nuevoUsuario);
        return new ResultadoRegistroDto
        {
            Id = nuevoUsuario.Id,
            NombreUsuario = nuevoUsuario.UserName!,
            CorreoElectronico = nuevoUsuario.Email!,
            NombreVisible = nuevoUsuario.Name ?? string.Empty
        }

        ;    }
    [Authorize]
    //Metodo para obtener la sesion actual del usuario
    public async Task<ResultadoRegistroDto> ObtenerSesionActualAsync()
    {
        var usuario = await _userManager.GetByIdAsync(CurrentUser.GetId());
        return new ResultadoRegistroDto
        {
            Id = usuario.Id,
            NombreUsuario = usuario.UserName!,
            CorreoElectronico = usuario.Email!,
            NombreVisible = usuario.Name ?? string.Empty
        };
    }
}