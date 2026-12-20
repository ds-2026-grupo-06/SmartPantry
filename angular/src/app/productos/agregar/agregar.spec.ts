import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { vi } from 'vitest';

import { Agregar } from './agregar';
import { ProductsService } from '../../proxy/products/products.service';

describe('Agregar', () => {
  let component: Agregar;
  let fixture: ComponentFixture<Agregar>;

  const productsServiceMock = {
    create: vi.fn().mockReturnValue(of({})),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Agregar],
      providers: [
        provideRouter([]),
        { provide: ProductsService, useValue: productsServiceMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Agregar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
