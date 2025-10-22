import { Component, OnInit, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'app-validation-message',
  templateUrl: './validation-message.component.html',
  standalone: false, // do thằng này là đem vào module chung nên kh khai báo == true được v thì kh đưa vào NgModule được
})
export class ValidationMessageComponent implements OnInit {
  @Input() entityForm: FormGroup = new FormGroup({});
  @Input() fieldName: string = '';
  @Input() validationMessages: any;
  constructor() { }

  ngOnInit(): void {

  }

}