import type { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'reserva',
    loadComponent: () => import('./reserva/reserva.page').then((m) => m.ReservaPage),
  },
  {
    path: '',
    redirectTo: 'reserva',
    pathMatch: 'full',
  },
];
