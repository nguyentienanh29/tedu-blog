import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => import('./views/auth/auth.routes').then((m) => m.routes)
  },
  {
    path: '',
    loadComponent: () => import('./layout').then(m => m.DefaultLayoutComponent),
    data: {
      title: 'Home'
    },
    children: [
      {
        path: 'dashboard',
        loadChildren: () => import('./views/dashboard/routes').then((m) => m.routes)
      },
      {
        path: 'system',
        loadChildren: () => import('./views/system/system.routes').then((m) => m.routes)
      },
      {
        path: 'content',
        loadChildren: () => import('./views/content/content.routes').then((m) => m.routes)
      },
      {
        path: 'royalty',
        loadChildren: () => import('./views/royalty/royalty.routes').then((m) => m.routes)
      },
    ]
  },
  { path: '**', redirectTo: 'dashboard' } // wild card từ approot url if url not found => Dashboard
];
