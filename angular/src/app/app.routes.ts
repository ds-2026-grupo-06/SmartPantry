import { inject } from '@angular/core';
import { AuthService } from '@abp/ng.core';
import { CanActivateFn, Router, Routes } from '@angular/router';

export const sesionGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  return authService.isAuthenticated ? true : router.createUrlTree(['/login']);
};

export const APP_ROUTES: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'login',
  },
  {
    path: 'login',
    loadComponent: () => import('./acceso/login/login').then(c => c.Login),
  },
  {
    path: 'registro',
    loadComponent: () => import('./acceso/registro/registro').then(m => m.Registro),
  },
  {
    path: 'home',
    loadComponent: () => import('./home/home.component').then(c => c.HomeComponent),
    canActivate: [sesionGuard],
  },
  {
    path: 'pantry',
    loadComponent: () => import('./pantry/pantry.component').then(m => m.PantryComponent),
    canActivate: [sesionGuard],
  },
  {
    path: 'identity',
    loadChildren: () => import('@abp/ng.identity').then(c => c.createRoutes()),
  },
  {
    path: 'tenant-management',
    loadChildren: () => import('@abp/ng.tenant-management').then(c => c.createRoutes()),
  },
  {
    path: 'setting-management',
    loadChildren: () => import('@abp/ng.setting-management').then(c => c.createRoutes()),
  },
  {
    path: 'perfil',
    loadComponent: () => import('./usuario/perfil/perfil').then(m => m.Perfil),
    canActivate: [sesionGuard],
  },
  {
    path: 'productos',
    loadComponent: () => import('./productos/productos').then(m => m.Productos),
    canActivate: [sesionGuard],
  },
  {
    path: 'productos/busqueda-texto',
    loadComponent: () =>
      import('./productos/busqueda-texto/busqueda-texto').then(m => m.BusquedaTexto),
    canActivate: [sesionGuard],
  },
  {
    path: 'productos/busqueda-codigo',
    loadComponent: () =>
      import('./productos/busqueda-codigo/busqueda-codigo').then(m => m.BusquedaCodigo),
    canActivate: [sesionGuard],
  },
  {
    path: 'productos/agregar',
    loadComponent: () =>
      import('./productos/agregar/agregar').then(m => m.Agregar),
    canActivate: [sesionGuard],
  },
  {
    path: 'productos/detalle/:barcode',
    loadComponent: () =>
      import('./productos/detalle-producto/detalle-producto').then(m => m.DetalleProducto),
    canActivate: [sesionGuard],
  },
];
