import { Routes } from '@angular/router';
import { AuthGuard } from '../../shared/auth.guard';
import { RoyaltyMonthComponent } from './royalty-month/royalty-month.component';
import { RoyaltyUserComponent } from './royalty-user/royalty-user.component';
import { TransactionComponent } from './transactions/transaction.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'transactions',
    pathMatch: 'full',
  }, 
  {
    path: 'royalty-month',
    loadComponent: () => import('./royalty-month/royalty-month.component').then(m => m.RoyaltyMonthComponent),
    data: {
      title: 'Thống kê tháng',
      requiredPolicy: 'Permissions.Royalty.View',
    },
    canActivate: [AuthGuard],
  },
   {
    path: 'royalty-user',
    loadComponent: () => import('./royalty-user/royalty-user.component').then(m => m.RoyaltyUserComponent),
    data: {
      title: 'Thống kê tác giả',
      requiredPolicy: 'Permissions.Royalty.View',
    },
    canActivate: [AuthGuard],
  },
  {
    path: 'transactions',
    loadComponent: () => import('./transactions/transaction.component').then(m => m.TransactionComponent),
    data: {
      title: 'Giao dịch',
      requiredPolicy: 'Permissions.Royalty.View',
    },
    canActivate: [AuthGuard],
  },
  // wild card từ ./content/.. url if url not found => về 1 path mà mình muốn nó là  wildcard CỤC BỘ cho nhánh /content
];