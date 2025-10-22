import { Component, OnDestroy, OnInit } from '@angular/core';
import { ConfirmationService } from 'primeng/api';
import { DialogService, DynamicDialogComponent } from 'primeng/dynamicdialog';
import { Subject, take, takeUntil } from 'rxjs';
import { MessageConstants } from '../../../shared/constants/messages.constant';
import { AlertService } from '../../../shared/services/alert.service';
import { AdminApiPostApiClient, AdminApiPostCategoryApiClient, PostCategoryDto, PostDto, PostInListDto, PostInListDtoPagedResult } from '../../../api/admin-api.service.generated';

import { PostDetailComponent } from './post-detail.component';
import { PostActivityLogsComponent } from './post-activity-logs.component';
import { PostSeriesComponent } from './post-series.component';
import { PostReturnReasonComponent } from './post-return-reason.component';
import { CoreSharedModule } from '../../../shared/modules/core-shared.modules';
import { PrimengSharedModule } from '../../../shared/modules/primeng-shared.modules';
import { TeduSharedModule } from '../../../shared/modules/tedu-shared.modules';

@Component({
    selector: 'app-post',
    templateUrl: './post.component.html',
    imports:
        [
            TeduSharedModule,
            PrimengSharedModule,
            CoreSharedModule
        ],
})
export class PostComponent implements OnInit, OnDestroy {

    //System variables
    private ngUnsubscribe = new Subject<void>();
    public blockedPanel: boolean = false;

    //Paging variables
    public pageIndex: number = 1;
    public pageSize: number = 10;
    public totalCount: number = 0;

    //Business variables
    public items: PostInListDto[] = [];
    public selectedItems: PostInListDto[] = [];
    public keyword: string = '';

    public categoryId?: string | null;
    public postCategories: any[] = [];


    constructor(
        private postCategoryApiClient: AdminApiPostCategoryApiClient,
        private postApiClient: AdminApiPostApiClient,
        public dialogService: DialogService,
        private alertService: AlertService,
        private confirmationService: ConfirmationService) { }

    ngOnDestroy(): void {
        this.ngUnsubscribe.next();
        this.ngUnsubscribe.complete();
    }

    ngOnInit() {
        this.loadPostCategories();
        this.loadData();
    }

    loadData(selectionId?: string) {
        this.toggleBlockUI(true);
        this.postApiClient.getPostsPaging(this.keyword, this.categoryId, this.pageIndex, this.pageSize)
            .pipe(takeUntil(this.ngUnsubscribe))
            .subscribe({
                next: (response: PostInListDtoPagedResult) => {
                    this.items = response.results as PostInListDto[];
                    this.totalCount = response.rowCount as number;
                    if (selectionId != null) {
                        this.selectedItems = this.items.filter(x => x.id == selectionId);
                    }
                    this.toggleBlockUI(false);
                },
                error: () => {
                    this.toggleBlockUI(false);
                }
            });
    }

    loadPostCategories() {
        this.postCategoryApiClient.getPostCategories()
            .subscribe((response: PostCategoryDto[]) => {
                response.forEach(element => {
                    this.postCategories.push({
                        value: element.id,
                        label: element.name
                    })
                });
            });
    }

    showAddModal() {
        const ref = this.dialogService.open(PostDetailComponent, {
            header: 'Thêm mới bài viết',
            width: '70%'
        });

        ref!.onClose.pipe(take(1)).subscribe((data?: boolean) => {
            if (data) {
                this.alertService.showSuccess(MessageConstants.CREATED_OK_MSG);
                this.selectedItems = [];
                this.loadData();
            }
        });
    }

    showEditModal() {
        if (this.selectedItems.length == 0) {
            this.alertService.showError(MessageConstants.NOT_CHOOSE_ANY_RECORD);
            return;
        }
        var id = this.selectedItems[0].id;
        const ref = this.dialogService.open(PostDetailComponent, {
            data: {
                id: id
            },
            header: 'Cập nhật bài viết',
            width: '70%'
        });
        ref!.onClose.pipe(take(1)).subscribe((data?: boolean) => {
            if (data) {
                this.alertService.showSuccess(MessageConstants.CREATED_OK_MSG);
                this.selectedItems = [];
                this.loadData(id);
            }
        });
    }

    pageChanged(event: any): void {
        this.pageIndex = event.page +1 ;
        this.pageSize = event.rows;
        this.loadData();
    }

    deleteItems() {
        if (this.selectedItems.length == 0) {
            this.alertService.showError(MessageConstants.NOT_CHOOSE_ANY_RECORD);
            return;
        }
        var ids = [] as string[];
        this.selectedItems.forEach(element => {
            ids.push(element.id as string);
        });
        this.confirmationService.confirm({
            message: MessageConstants.CONFIRM_DELETE_MSG,
            accept: () => {
                this.deleteItemsConfirm(ids);
            }
        });
    }

    deleteItemsConfirm(ids: any[]) {
        this.toggleBlockUI(true);
        this.postApiClient.deletePosts(ids).subscribe({
            next: () => {
                this.alertService.showSuccess(MessageConstants.DELETED_OK_MSG);
                this.loadData();
                this.selectedItems = [];
                this.toggleBlockUI(false);
            },
            error: () => {
                this.toggleBlockUI(false);
            }
        });
    }

    addToSeries(id: string) {
        const ref = this.dialogService.open(PostSeriesComponent, {
            data: {
                id: id
            },
            header: 'Thêm vào loạt bài',
            width: '70%'
        });
      
        ref!.onClose.pipe(take(1)).subscribe((data: PostDto) => {
            if (data) {
                this.alertService.showSuccess(MessageConstants.UPDATED_OK_MSG);
                this.selectedItems = [];
                this.loadData(data.id);
            }
        });
    }

    approve(id: string) {
        this.toggleBlockUI(true);
        this.postApiClient.approvePost(id).subscribe({
            next: () => {
                this.alertService.showSuccess(MessageConstants.UPDATED_OK_MSG);
                this.loadData();
                this.selectedItems = [];
                this.toggleBlockUI(false);
            },
            error: () => {
                this.toggleBlockUI(false);
            }
        });
    }

    sendToApprove(id: string) {
        this.toggleBlockUI(true);
        this.postApiClient.sendToApprove(id).subscribe({
            next: () => {
                this.alertService.showSuccess(MessageConstants.UPDATED_OK_MSG);
                this.loadData();
                this.selectedItems = [];
                this.toggleBlockUI(false);
            },
            error: () => {
                this.toggleBlockUI(false);
            }
        });
    }

    reject(id: string) {
        const ref = this.dialogService.open(PostReturnReasonComponent, {
            data: {
                id: id
            },
            header: 'Trả lại bài',
            width: '70%'
        });
       ref!.onClose.pipe(take(1)).subscribe((data: PostDto) => {
            if (data) {
                this.alertService.showSuccess(MessageConstants.UPDATED_OK_MSG);
                this.selectedItems = [];
                this.loadData(data.id);
            }
        });
    }

    showLogs(id: string) {
        const ref = this.dialogService.open(PostActivityLogsComponent, {
            data: {
                id: id
            },
            header: 'Xem lịch sử',
            width: '70%'
        });

         ref!.onClose.pipe(take(1)).subscribe(() => {
           
                this.alertService.showSuccess(MessageConstants.UPDATED_OK_MSG);
                this.selectedItems = [];
                this.loadData(id);          
        });     
    }

    private toggleBlockUI(enabled: boolean) {
        if (enabled == true) {
            this.blockedPanel = true;
        }
        else {
            setTimeout(() => {
                this.blockedPanel = false;
            }, 1000);
        }

    }
}