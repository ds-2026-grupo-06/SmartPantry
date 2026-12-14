import { Component, inject } from '@angular/core';
import { AuthService } from '@abp/ng.core';
import { Router, RouterLink } from '@angular/router';
import { Perfil } from '../../usuario/perfil/perfil';

@Component({
  selector: 'app-barra-superior',
  imports: [RouterLink],
  templateUrl: './barra-superior.html',
  styleUrl: './barra-superior.scss',
})
export class BarraSuperior {

  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  cerrarSesion(): void {
    this.authService.logout().subscribe(() => {
      this.router.navigate(['/login']);
    });
  }
}
