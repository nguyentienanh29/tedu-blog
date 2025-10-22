import { Injectable } from '@angular/core';
import { MessageService } from 'primeng/api';

@Injectable({
  providedIn: 'root',
})
export class AlertService {
    constructor(private messageService: MessageService) {
    }

    showSuccess(message: string) {
        this.messageService.add({ key: 'br', severity: 'success', summary: 'Thành công', detail: message });
    }

    showError(message: string) {
        this.messageService.add({ key: 'br', severity: 'error', summary: 'Lỗi', detail: message });
    }
}