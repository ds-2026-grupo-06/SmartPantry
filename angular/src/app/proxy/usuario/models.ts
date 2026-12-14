
export interface ActualizarPerfilDto {
  nombreVisible: string;
  correoElectronico: string;
  fotoPerfil?: string | null;
}

export interface PerfilDto {
  nombreVisible?: string;
  correoElectronico?: string;
  fotoPerfil?: string | null;
  nombreUsuario?: string;
}
