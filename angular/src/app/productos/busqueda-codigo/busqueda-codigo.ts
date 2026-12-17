import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductsService } from '../../proxy/products/products.service';
import { ExternalProductDto } from '../../proxy/products/barcode/models';

@Component({
  selector: 'app-busqueda-codigo',
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './busqueda-codigo.html',
  styleUrl: './busqueda-codigo.scss',
})
export class BusquedaCodigo {
  private fb = inject(FormBuilder);
  private productService = inject(ProductsService);

  busquedaForm: FormGroup = this.fb.group({
    codigo: ['', [Validators.required, Validators.maxLength(100)]],
  });

  productoEncontrado = signal<ExternalProductDto | null>(null);
  cargando = signal(false);
  mensajeError = signal('');

  buscarProducto(): void {
    // 1. Validar que haya un código escrito
    if (this.busquedaForm.invalid) {
      this.busquedaForm.markAllAsTouched();
      return;
    }

    const codigo = this.busquedaForm.value.codigo.trim();

    // 2. Limpiar resultados anteriores e iniciar carga
    this.cargando.set(true);
    this.mensajeError.set('');
    this.productoEncontrado.set(null);

    // 3. Llamar al proxy pasando el objeto { barcode: codigo }
    this.productService.getByBarcode({ barcode: codigo }).subscribe({
      next: (producto: ExternalProductDto) => {
        if (!producto) {
          this.mensajeError.set(`No se encontró ningún producto con el código ${codigo}.`);
        } else {
          this.productoEncontrado.set(producto);
        }
        this.cargando.set(false);
      },
      error: () => {
        this.mensajeError.set('Error al buscar el producto. Verificá que el backend esté activo.');
        this.cargando.set(false);
      },
    });
  }
}
