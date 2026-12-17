import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BusquedaTexto } from './busqueda-texto';

describe('BusquedaTexto', () => {
  let component: BusquedaTexto;
  let fixture: ComponentFixture<BusquedaTexto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BusquedaTexto]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BusquedaTexto);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
