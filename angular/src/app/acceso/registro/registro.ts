import { Component } from '@angular/core';
import { inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '@abp/ng.core';
import { ToasterService } from '@abp/ng.theme.shared';
import { AccesoService } from '../../proxy/acceso/acceso.service';
import { RegistrarUsuarioDto } from '../../proxy/acceso/models';
import {Router} from '@angular/router'


@Component({
  selector: 'app-registro',
  imports: [ReactiveFormsModule],
  templateUrl: './registro.html',
  styleUrl: './registro.scss',
})
export class Registro {
  private readonly formBuilder = inject(FormBuilder);
  private readonly accesoService = inject(AccesoService);
  private readonly authService = inject(AuthService);
  private readonly toaster = inject(ToasterService);
  private readonly router = inject(Router);

  form = this.formBuilder.group({
    nombreUsuario: ['', [Validators.required, Validators.maxLength(100)]],
    correoElectronico: ['', [Validators.required, Validators.email]],
    contrasena: ['', [Validators.required]],
    nombreVisible: ['', [Validators.required, Validators.maxLength(100)]],
  })
  registrar(): void {
    if (this.form.invalid) {
      return;
    }
    this.accesoService.registrar(this.form.value as RegistrarUsuarioDto).subscribe({
      next: () => {
        this.toaster.success('Registro exitoso');
        this.router.navigate(['/login']);
      }
    });
  }
}

