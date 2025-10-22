import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import {
  provideRouter
} from '@angular/router';
import { DropdownModule, SidebarModule } from '@coreui/angular';
import { IconSetService } from '@coreui/icons-angular';
import { routes } from './app.routes';
import {
  ADMIN_API_BASE_URL,
  AdminApiAuthApiClient,
  AdminApiPostApiClient,
  AdminApiPostCategoryApiClient,
  AdminApiRoleApiClient,
  AdminApiRoyaltyApiClient,
  AdminApiSeriesApiClient,
  AdminApiTestApiClient,
  AdminApiTokenApiClient,
  AdminApiUserApiClient
} from './api/admin-api.service.generated';
import { environment } from '../enviroments/environment';
//
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { TokenInterceptor } from './shared/interceptors/token.interceptor';
import { MessageService, ConfirmationService } from 'primeng/api';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { AlertService } from './shared/services/alert.service';
import { GlobalHttpInterceptorService } from './shared/interceptors/error-handler-interceptor';


export const appConfig: ApplicationConfig = {
  providers: [
    // 1) Các “provider functions” (standalone-first)
    // những cái này liệt kê 1 mãng provider ra sẵn để khỏi khai báo nhiều trong app
    provideHttpClient(
      withInterceptorsFromDi()
    ),
    provideRouter(routes),
    provideAnimationsAsync(),
    providePrimeNG({

      theme: { preset: Aura },
      ripple: true,
    }),

    // 2) Giá trị cấu hình (tokens) Factory / Existing provider
    { provide: ADMIN_API_BASE_URL, useValue: environment.API_URL },
    // 3) Service classes
    IconSetService,// CoreUI icon service (class provider) 
    MessageService,
    ConfirmationService,
    //AlertService,
    // 4) Bridge cho lib còn NgModule
    // NgModule trong standalone component: OK
    importProvidersFrom(
      SidebarModule,
      DropdownModule,
    ),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: TokenInterceptor,
      multi: true   // bắt buộc: cho phép nhiều interceptor cùng tồn tại
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: GlobalHttpInterceptorService,
      multi: true
    },
    //5)
    AdminApiAuthApiClient,
    AdminApiPostApiClient,
    AdminApiRoleApiClient,
    AdminApiTestApiClient,
    AdminApiTokenApiClient,
    AdminApiUserApiClient,
    AdminApiPostCategoryApiClient,
    AdminApiSeriesApiClient,
    AdminApiRoyaltyApiClient
  ],
};
