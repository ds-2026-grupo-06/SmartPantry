import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { vi } from 'vitest';
import { BusquedaCodigo } from './busqueda-codigo';
import { ProductsService } from '../../proxy/products/products.service';

describe('BusquedaCodigo', () => {
  let component: BusquedaCodigo;
  let fixture: ComponentFixture<BusquedaCodigo>;

  const productsServiceMock = {
    getByBarcode: vi.fn().mockReturnValue(of(null)),
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    await TestBed.configureTestingModule({
      imports: [BusquedaCodigo],
      providers: [
        provideRouter([]),
        { provide: ProductsService, useValue: productsServiceMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(BusquedaCodigo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
