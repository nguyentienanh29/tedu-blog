import { NgModule } from '@angular/core';
import { CoreSharedModule } from './core-shared.modules';
//component
import { ValidationMessageComponent } from './validation-message/validation-message.component';
//directive
import { PermissionDirective } from './permission.directive';

@NgModule({
  imports:
    [
      CoreSharedModule, // import module do Component cần xài
      PermissionDirective
    ],
  declarations:
    [
      ValidationMessageComponent,  
    ],
  exports:
    [
      ValidationMessageComponent
    ]
})
export class TeduSharedModule { }


