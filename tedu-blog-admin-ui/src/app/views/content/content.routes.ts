import { Routes } from '@angular/router';
import { AuthGuard } from '../../shared/auth.guard';
import { PostCategoryComponent } from './post-categories/post-category.component';
import { SeriesComponent } from './series/series.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'posts',
    pathMatch: 'full',
  },
  {
    path: 'posts',
    loadComponent: () => import('./posts/post.component').then(m => m.PostComponent),
    data: {
      title: 'Bài viết',
      requiredPolicy: 'Permissions.Posts.View',
    },
    canActivate: [AuthGuard],
  },

  {
    path: 'post-categories',
    component: PostCategoryComponent,
    data: {
      title: 'Danh mục',
      requiredPolicy: 'Permissions.PostCategories.View',
    },
    canActivate: [AuthGuard],
  },

  {
    path: 'series',
    component: SeriesComponent,
    data: {
      title: 'Danh mục',
      requiredPolicy: 'Permissions.Series.View',
    },
    canActivate: [AuthGuard],
  },
  
  // wild card từ ./content/.. url if url not found => về 1 path mà mình muốn nó là  wildcard CỤC BỘ cho nhánh /content
];
