import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { vi } from 'vitest';
import { DetalleProducto } from './detalle-producto';
import { ProductsService } from '../../proxy/products/products.service';
import { ExternalProductDto } from '../../proxy/products/barcode/models';

describe('DetalleProducto', () => {
  let component: DetalleProducto;
  let fixture: ComponentFixture<DetalleProducto>;

  const productoMock: ExternalProductDto = {
    barcode: '3017620422003',
    name: 'Nutella',
    brand: 'Ferrero',
    quantity: '400 g',
    imageUrl: 'https://images.openfoodfacts.org/nutella.jpg',
    nutrients: 'Energía: 539 kcal/100g',
    categorias: 'Cremas para untar',
    ingredientes: 'Azúcar, aceite de palma, avellanas',
    alergenos: 'leche, avellanas, soja',
    nutriScore: 'E',
    novaGroup: 4,
  };

  const productsServiceMock = {
    getByBarcode: vi.fn().mockReturnValue(of(productoMock)),
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    await TestBed.configureTestingModule({
      imports: [DetalleProducto],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            paramMap: of(convertToParamMap({ barcode: '3017620422003' })),
            queryParamMap: of(convertToParamMap({ origen: 'codigo' })),
          },
        },
        { provide: ProductsService, useValue: productsServiceMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(DetalleProducto);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('debería crearse y cargar el detalle del producto por barcode', () => {
    expect(component).toBeTruthy();
    expect(productsServiceMock.getByBarcode).toHaveBeenCalledWith({
      barcode: '3017620422003',
    });
    expect(component.producto()?.name).toBe('Nutella');
    expect(component.cargando()).toBe(false);
  });
});
