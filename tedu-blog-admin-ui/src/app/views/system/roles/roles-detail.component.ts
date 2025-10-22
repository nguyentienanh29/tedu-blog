import { Component, OnInit, EventEmitter, OnDestroy } from '@angular/core';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { Subject, takeUntil } from 'rxjs';
import { AdminApiRoleApiClient, RoleDto } from '../../../api/admin-api.service.generated';
import { UtilityService } from '../../../shared/services/utility.service';
import { TeduSharedModule } from '../../../shared/modules/tedu-shared.modules';
import { PrimengSharedModule } from '../../../shared/modules/primeng-shared.modules';
import { CoreSharedModule } from '../../../shared/modules/core-shared.modules';
import {
    Validators,
    FormControl,
    FormGroup,
    FormBuilder,
} from '@angular/forms';

@Component({
    templateUrl: 'roles-detail.component.html',
    imports: [
        TeduSharedModule,
        PrimengSharedModule,
        CoreSharedModule
    ]
})
export class RolesDetailComponent implements OnInit, OnDestroy {
    private ngUnsubscribe = new Subject<void>();

    // Default
    public blockedPanelDetail: boolean = false;
    public form: FormGroup = new FormGroup({});
    public title: string = '';
    public btnDisabled = false;
    public saveBtnName: string = '';
    public closeBtnName: string = '';
    selectedEntity = {} as RoleDto;

    // Validate
    noSpecial: RegExp = /^[^<>*!_~]+$/;

    validationMessages = {
        name: [
            { type: 'required', message: 'Bạn phải nhập tên quyền' },
            { type: 'minlength', message: 'Bạn phải nhập ít nhất 3 kí tự' },
            { type: 'maxlength', message: 'Bạn không được nhập quá 255 kí tự' },
        ],
        displayName: [{ type: 'required', message: 'Bạn phải tên hiển thị' }],
    };

    //formSavedEventEmitter: EventEmitter<any> = new EventEmitter();

    constructor(
        public ref: DynamicDialogRef,
        public config: DynamicDialogConfig,
        private roleService: AdminApiRoleApiClient,
        private utilService: UtilityService,
        private fb: FormBuilder
    ) { }

    ngOnDestroy(): void {
        if (this.ref) {
            this.ref.close();
        }
        this.ngUnsubscribe.next();
        this.ngUnsubscribe.complete();
    }

    ngOnInit() {
        this.buildForm(); // build form trước
        
        //load detail form sau 
        if (this.utilService.isEmpty(this.config.data?.id) == false) {
            this.loadDetail(this.config.data.id);
            this.saveBtnName = 'Cập nhật';
            this.closeBtnName = 'Hủy';
        } else {
            this.saveBtnName = 'Thêm';
            this.closeBtnName = 'Đóng';
        }
    }

    loadDetail(id: any) {
        this.toggleBlockUI(true);
        this.roleService
            .getRoleById(id)
            .pipe(takeUntil(this.ngUnsubscribe))
            .subscribe({
                next: (response: RoleDto) => {
                    this.selectedEntity = response;
                    this.buildForm();
                    this.toggleBlockUI(false);
                },
                error: () => {
                    this.toggleBlockUI(false);
                },
            });
    }

    buildForm() {
        this.form = this.fb.group({
            name: new FormControl(
                this.selectedEntity.name || null,
                Validators.compose([
                    Validators.required,
                    Validators.maxLength(255),
                    Validators.minLength(3),
                ])
            ),
            displayName: new FormControl(
                this.selectedEntity.displayName || null,
                Validators.required
            ),
        });
    }

    saveChange() {
        this.toggleBlockUI(true);

        this.saveData();
    }

    private saveData() {
        if (this.utilService.isEmpty(this.config.data?.id)) {
            this.roleService
                .createRole(this.form.value)
                .pipe(takeUntil(this.ngUnsubscribe))
                .subscribe(() => {
                    this.ref.close(this.form.value);
                    this.toggleBlockUI(false);
                });
        } else {
            this.roleService
                .updateRole(this.config.data.id, this.form.value)
                .pipe(takeUntil(this.ngUnsubscribe))
                .subscribe(() => {
                    this.toggleBlockUI(false);
                    this.ref.close(this.form.value);
                });
        }
    }

    private toggleBlockUI(enabled: boolean) {
        if (enabled == true) {
            this.btnDisabled = true;
            this.blockedPanelDetail = true;
        } else {
            setTimeout(() => {
                this.btnDisabled = false;
                this.blockedPanelDetail = false;
            }, 1000);
        }
    }
}