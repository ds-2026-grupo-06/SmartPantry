import type { EntityDto } from '@abp/ng.core';

export interface RegistrarUsuarioDto {
  nombreUsuario: string;
  correoElectronico: string;
  contrasena: string;
  nombreVisible: string;
}

export interface ResultadoRegistroDto extends EntityDto<string> {
  nombreUsuario?: string;
  correoElectronico?: string;
  nombreVisible?: string;
}
