import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BusquedaCodigo } from './busqueda-codigo';

describe('BusquedaCodigo', () => {
  let component: BusquedaCodigo;
  let fixture: ComponentFixture<BusquedaCodigo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BusquedaCodigo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BusquedaCodigo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
