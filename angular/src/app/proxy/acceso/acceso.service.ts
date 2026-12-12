import type { RegistrarUsuarioDto, ResultadoRegistroDto } from './models';
import { RestService, Rest } from '@abp/ng.core';
import { Injectable, inject } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AccesoService {
  private restService = inject(RestService);
  apiName = 'Default';
  

  getSesionActual = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, ResultadoRegistroDto>({
      method: 'GET',
      headers: { Accept: 'application/json' },
      url: '/api/app/acceso/sesion-actual',
    },
    { apiName: this.apiName,...config });
  

  registrar = (input: RegistrarUsuarioDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, ResultadoRegistroDto>({
      method: 'POST',
      headers: { Accept: 'application/json' },
      url: '/api/app/acceso/registrar',
      body: input,
    },
    { apiName: this.apiName,...config });
}