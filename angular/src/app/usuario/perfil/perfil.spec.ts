import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { vi } from 'vitest';
import { Perfil } from './perfil';
import { PerfilService } from '../../proxy/usuario/perfil.service';
import { PerfilDto } from '../../proxy/usuario/models';

describe('Perfil', () => {
  let component: Perfil;
  let fixture: ComponentFixture<Perfil>;

  const perfilInicialMock: PerfilDto = {
    nombreUsuario: 'bwilbers',
    nombreVisible: 'Brian Wilbers',
    correoElectronico: 'brian@ejemplo.com',
    fotoPerfil: '',
  };

  // Simulamos el servicio de ABP para no depender de RestService ni de red real
  const perfilServiceMock = {
    getPerfil: vi.fn().mockReturnValue(of(perfilInicialMock)),
    updatePerfil: vi.fn().mockReturnValue(of(perfilInicialMock)),
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    await TestBed.configureTestingModule({
      imports: [Perfil],
      providers: [
        provideRouter([]),
        { provide: PerfilService, useValue: perfilServiceMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Perfil);
    component = fixture.componentInstance;
    fixture.detectChanges(); // Ejecuta ngOnInit() y carga el mock
  });

  it('debería crearse y cargar los datos iniciales del perfil', () => {
    expect(component).toBeTruthy();
    expect(perfilServiceMock.getPerfil).toHaveBeenCalledTimes(1);
    expect(component.nombreUsuario()).toBe('bwilbers');
    expect(component.perfilForm.value.nombreVisible).toBe('Brian Wilbers');
    expect(component.cargando()).toBe(false);
  });

  it('no debería llamar a updatePerfil si el formulario es inválido', () => {
    component.perfilForm.patchValue({
      nombreVisible: '',
      correoElectronico: 'correo-invalido',
    });

    component.guardarCambios();

    expect(component.perfilForm.invalid).toBe(true);
    expect(perfilServiceMock.updatePerfil).not.toHaveBeenCalled();
  });

  it('debería enviar los datos actualizados al guardar cambios válidos', () => {
    const actualizado: PerfilDto = {
      nombreUsuario: 'bwilbers',
      nombreVisible: 'Brian N. Wilbers',
      correoElectronico: 'nuevo@ejemplo.com',
      fotoPerfil: 'https://ejemplo.com/foto.png',
    };
    perfilServiceMock.updatePerfil.mockReturnValueOnce(of(actualizado));

    component.perfilForm.patchValue({
      nombreVisible: 'Brian N. Wilbers',
      correoElectronico: 'nuevo@ejemplo.com',
      fotoPerfil: 'https://ejemplo.com/foto.png',
    });

    component.guardarCambios();

    expect(perfilServiceMock.updatePerfil).toHaveBeenCalledWith({
      nombreVisible: 'Brian N. Wilbers',
      correoElectronico: 'nuevo@ejemplo.com',
      fotoPerfil: 'https://ejemplo.com/foto.png',
    });
    expect(component.mensajeExito()).toContain('actualizó correctamente');
  });
});
