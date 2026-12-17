import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductsService } from '../../proxy/products/products.service';
import { ExternalProductDto } from '../../proxy/products/barcode/models';

@Component({
  selector: 'app-detalle-producto',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './detalle-producto.html',
  styleUrl: './detalle-producto.scss',
})
export class DetalleProducto implements OnInit {
  private route = inject(ActivatedRoute);
  private productsService = inject(ProductsService);

  producto = signal<ExternalProductDto | null>(null);
  cargando = signal(true);
  mensajeError = signal('');

  ngOnInit(): void {
    // Escucha el parámetro :barcode de la URL (ej. /productos/detalle/7790895000997)
    this.route.paramMap.subscribe(params => {
      const barcode = params.get('barcode')?.trim();
      if (!barcode) {
        this.mensajeError.set('No se especificó un código de barras válido.');
        this.cargando.set(false);
        return;
      }
      this.cargarDetalle(barcode);
    });
  }

  cargarDetalle(barcode: string): void {
    this.cargando.set(true);
    this.mensajeError.set('');
    this.producto.set(null);

    this.productsService.getByBarcode({ barcode }).subscribe({
      next: (datos: ExternalProductDto) => {
        if (!datos) {
          this.mensajeError.set(`No se encontró ningún producto con el código ${barcode}.`);
        } else {
          this.producto.set(datos);
        }
        this.cargando.set(false);
      },
      error: (err) => {
        console.error('Error al obtener detalle del producto:', err);
        const detalle =
          err?.error?.error?.message ||
          'No se pudo obtener la información del producto en este momento.';
        this.mensajeError.set(detalle);
        this.cargando.set(false);
      },
    });
  }

  // Devuelve la clase de color Bootstrap según la letra del Nutri-Score (A-E)
  claseNutriScore(grado?: string | null): string {
    switch (grado?.toUpperCase()) {
      case 'A':
        return 'bg-success';
      case 'B':
        return 'bg-info text-dark';
      case 'C':
        return 'bg-warning text-dark';
      case 'D':
        return 'bg-orange text-white';
      case 'E':
        return 'bg-danger';
      default:
        return 'bg-secondary';
    }
  }

  // Devuelve una descripción clara del grupo NOVA (1-4)
  descripcionNova(grupo?: number | null): string {
    switch (grupo) {
      case 1:
        return 'NOVA 1 — Alimentos sin procesar o mínimamente procesados';
      case 2:
        return 'NOVA 2 — Ingredientes culinarios procesados';
      case 3:
        return 'NOVA 3 — Alimentos procesados';
      case 4:
        return 'NOVA 4 — Alimentos ultraprocesados';
      default:
        return 'No informado';
    }
  }
}
