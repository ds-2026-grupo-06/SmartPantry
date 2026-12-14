import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PerfilService } from '../../proxy/usuario/perfil.service';
import { ActualizarPerfilDto, PerfilDto } from '../../proxy/usuario/models';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './perfil.html',
  styleUrl: './perfil.scss',
})
export class Perfil implements OnInit {

// Inyeccion de las herramientas
  private fb = inject(FormBuilder);
  private perfilService = inject(PerfilService);

// Creacion del formulario
  perfilForm: FormGroup = this.fb.group({
    nombreVisible: ['', [Validators.required, Validators.maxLength(100)]],
    correoElectronico: ['', [Validators.required, Validators.email, Validators.maxLength(100)]],
    fotoPerfil: [''],
  });

  // Usamos signals para que Angular refresque el HTML automáticamente al cambiar
  nombreUsuario = signal('');
  cargando = signal(true);
  guardando = signal(false);
  mensajeExito = signal('');
  mensajeError = signal('');

// Al inicial llamamos a CargarPerfil
  ngOnInit(): void {
    this.cargarPerfil();
  }

  // Método público que consulta al backend los datos del usuario autenticado
  cargarPerfil(): void {
    // 1. Activa el estado de carga para mostrar el cartel de "Cargando..." en el HTML
    this.cargando.set(true);
    // 2. Limpia cualquier mensaje de error anterior antes de hacer una nueva petición
    this.mensajeError.set('');

    // 3. Llama al método getPerfil() (envía un GET al backend)
    this.perfilService.getPerfil().subscribe({

      // Camino de éxito: se ejecuta cuando el backend responde con código 200 OK y entrega los datos
      next: (datos: PerfilDto) => {
        // Guarda el nombre de usuario en el signal (si viene nulo o indefinido, usa texto vacío '')
        this.nombreUsuario.set(datos.nombreUsuario || '');

        // Rellena los campos editables del formulario reactivo con los valores traídos de la base de datos
        this.perfilForm.patchValue({
          nombreVisible: datos.nombreVisible || '',
          correoElectronico: datos.correoElectronico || '',
          fotoPerfil: datos.fotoPerfil || '',
        });

        // Desactiva el estado de carga para ocultar el spinner/mensaje y mostrar el formulario en pantalla
        this.cargando.set(false);
      },

      // Camino de fallo: se ejecuta si el servidor devuelve un error (ej. 401 sin sesión o 500)
      error: (err) => {
        // Registra el detalle técnico en la consola del navegador para depuración
        console.error('Error al cargar perfil:', err);
        // Guarda un mensaje legible en el signal para mostrar la alerta roja al usuario
        this.mensajeError.set('No se pudieron cargar los datos del perfil. Verificá que hayas iniciado sesión.');
        // Apaga el estado de carga para que la pantalla no quede bloqueada
        this.cargando.set(false);
      },
    });
  }

  // Método que se ejecuta cuando el usuario envía el formulario (evento ngSubmit)
  guardarCambios(): void {
    // 1. Limpia mensajes previos de éxito o error antes de procesar el nuevo envío
    this.mensajeExito.set('');
    this.mensajeError.set('');

    // 2. Verifica si alguna regla de validación falló (ej. nombre vacío o correo sin formato válido)
    if (this.perfilForm.invalid) {
      // Marca todos los campos como "tocados" para que el HTML muestre los mensajes rojos de error
      this.perfilForm.markAllAsTouched();
      return;
    }

    // 3. Activa el estado de guardado para deshabilitar el botón y evitar clics duplicados
    this.guardando.set(true);

    // 4. Construye el objeto (DTO) que espera el endpoint PUT del backend
    const payload: ActualizarPerfilDto = {
      nombreVisible: this.perfilForm.value.nombreVisible.trim(),
      correoElectronico: this.perfilForm.value.correoElectronico.trim(),
      // El operador "?." evita errores si fotoPerfil fuera null/undefined; si queda vacío envía ''
      fotoPerfil: this.perfilForm.value.fotoPerfil?.trim() || '',
    };

    // 5. Envía los datos actualizados al backend mediante el proxy de ABP y espera respuesta
    this.perfilService.updatePerfil(payload).subscribe({

      // Camino de éxito: el servidor guardó los cambios en la base de datos (200 OK)
      next: (actualizado: PerfilDto) => {
        // Sincroniza el formulario con los datos definitivos devueltos por el servidor
        this.perfilForm.patchValue({
          nombreVisible: actualizado.nombreVisible,
          correoElectronico: actualizado.correoElectronico,
          fotoPerfil: actualizado.fotoPerfil || '',
        });
        // Muestra la alerta verde de confirmación en pantalla
        this.mensajeExito.set('Tu perfil se actualizó correctamente.');
        // Reactiva los botones del formulario
        this.guardando.set(false);
      },

      // Camino de error: falló la validación en el servidor (ej. correo ya registrado) o hubo error de red
      error: (err) => {
        // Imprime el error completo en consola para depurar
        console.error('Error al actualizar perfil:', err);
        // Extrae el mensaje de error específico enviado por ABP, o usa uno genérico si no viene detalle
        const detalle = err?.error?.error?.message || 'No se pudo actualizar el perfil.';
        // Muestra la alerta roja en pantalla
        this.mensajeError.set(detalle);
        // Reactiva los botones para que el usuario pueda corregir y reintentar
        this.guardando.set(false);
      },
    });
  }

  limpiarFoto(): void {
    this.perfilForm.patchValue({ fotoPerfil: '' });
  }
}
