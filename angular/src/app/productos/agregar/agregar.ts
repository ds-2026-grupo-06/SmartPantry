import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductsService } from '../../proxy/products/products.service';
import { CreateUpdateProductDto } from '../../proxy/products/models';

@Component({
  selector: 'app-agregar',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './agregar.html',
  styleUrl: './agregar.scss',
})
export class Agregar {
  private fb = inject(FormBuilder);
  private productService = inject(ProductsService);

  productForm: FormGroup = this.fb.group({
    barcode: ['', [Validators.required, Validators.maxLength(50)]],
    name: ['', [Validators.required, Validators.maxLength(128)]],
    brand: ['', [Validators.required, Validators.maxLength(128)]],
    quantity: ['', [Validators.required, Validators.maxLength(128)]],
    imageUrl: ['', [Validators.maxLength(256)]],
    nutrients: ['', [Validators.required, Validators.maxLength(256)]],
    categorias: ['', [Validators.maxLength(256)]],
    ingredientes: ['', [Validators.maxLength(256)]],
    alergenos: ['', [Validators.maxLength(256)]],
    nutriScore: ['', [Validators.maxLength(5)]],
    novaGroup: ['', [Validators.min(1), Validators.max(4)]],
  });

  cargando = signal(false);
  guardando = signal(false);
  mensajeExito = signal('');
  mensajeError = signal('');

  crearProducto(): void {
    this.mensajeExito.set('');
    this.mensajeError.set('');

    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    this.guardando.set(true);

    const payload: CreateUpdateProductDto = {
      barcode: this.productForm.value.barcode.trim(),
      name: this.productForm.value.name.trim(),
      brand: this.productForm.value.brand.trim(),
      quantity: this.productForm.value.quantity.trim(),
      imageUrl: this.productForm.value.imageUrl?.trim() || undefined,
      nutrients: this.productForm.value.nutrients.trim(),
      categorias: this.productForm.value.categorias?.trim() || undefined,
      ingredientes: this.productForm.value.ingredientes?.trim() || undefined,
      alergenos: this.productForm.value.alergenos?.trim() || undefined,
      nutriScore: this.productForm.value.nutriScore?.trim() || undefined,
      novaGroup: this.productForm.value.novaGroup
        ? Number(this.productForm.value.novaGroup)
        : undefined,
    };

    this.productService.create(payload).subscribe({
      next: () => {
        this.mensajeExito.set('El producto se agregó correctamente.');
        this.productForm.reset();
        this.guardando.set(false);
      },
      error: (err) => {
        console.error('Error al agregar el producto:', err);
        const detalle = err?.error?.error?.message || 'No se pudo agregar el producto.';
        this.mensajeError.set(detalle);
        this.guardando.set(false);
      },
    });
  }

  descartarCambios(): void {
    this.productForm.reset();
    this.mensajeExito.set('');
    this.mensajeError.set('');
  }
}
