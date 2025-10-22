import { NgModule } from '@angular/core';

//#region  PrimeNG
import {DialogService, DynamicDialogModule} from 'primeng/dynamicdialog';
import { PanelModule } from 'primeng/panel';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { CheckboxModule } from 'primeng/checkbox';
import { PaginatorModule } from 'primeng/paginator';
import { BlockUIModule } from 'primeng/blockui';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { KeyFilterModule } from 'primeng/keyfilter';
import { ToastModule } from 'primeng/toast';
import { BadgeModule } from 'primeng/badge';
import { ImageModule } from 'primeng/image';
import { IftaLabelModule } from 'primeng/iftalabel';
import { PickListModule } from 'primeng/picklist';
import { InputNumberModule } from 'primeng/inputnumber'; 
import { SelectModule } from 'primeng/select';
import { EditorModule } from 'primeng/editor';
//#endregion 

@NgModule({
  providers:
      [
        DialogService
      ],
  exports:
    [
      PanelModule, 
      InputTextModule, 
      ButtonModule, 
      TableModule,
      CheckboxModule, 
      PaginatorModule, 
      BlockUIModule, 
      ProgressSpinnerModule,    
      KeyFilterModule,
      DynamicDialogModule,
      ToastModule,
      BadgeModule,
      ImageModule,
      IftaLabelModule,
      PickListModule,
      InputNumberModule,
      SelectModule,
      EditorModule
    ],
})
export class PrimengSharedModule {}