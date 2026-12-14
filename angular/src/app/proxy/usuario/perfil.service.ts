import type { ActualizarPerfilDto, PerfilDto } from './models';
import { RestService, Rest } from '@abp/ng.core';
import { Injectable, inject } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class PerfilService {
  private restService = inject(RestService);
  apiName = 'Default';
  

  getPerfil = (config?: Partial<Rest.Config>) =>
    this.restService.request<any, PerfilDto>({
      method: 'GET',
      headers: { Accept: 'application/json' },
      url: '/api/app/perfil/perfil',
    },
    { apiName: this.apiName,...config });
  

  updatePerfil = (input: ActualizarPerfilDto, config?: Partial<Rest.Config>) =>
    this.restService.request<any, PerfilDto>({
      method: 'PUT',
      headers: { Accept: 'application/json' },
      url: '/api/app/perfil/perfil',
      body: input,
    },
    { apiName: this.apiName,...config });
}