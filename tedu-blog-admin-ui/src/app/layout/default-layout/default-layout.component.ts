import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { NgScrollbar } from 'ngx-scrollbar';
import { IconDirective } from '@coreui/icons-angular';
import {
  ContainerComponent,
  INavData,
  ShadowOnScrollDirective,
  SidebarBrandComponent,
  SidebarComponent,
  SidebarFooterComponent,
  SidebarHeaderComponent,
  SidebarNavComponent,
  SidebarToggleDirective,
  SidebarTogglerDirective
} from '@coreui/angular';

import { DefaultFooterComponent, DefaultHeaderComponent } from './';
import { navItems } from './_nav';
import { TokenStorageService } from '../../shared/services/token-storage.service';
import { UrlConstants } from '../../shared/constants/url.constants';
import { TeduSharedModule } from '../../shared/modules/tedu-shared.modules';

function isOverflown(element: HTMLElement) {
  return (
    element.scrollHeight > element.clientHeight ||
    element.scrollWidth > element.clientWidth
  );
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './default-layout.component.html',
  styleUrls: ['./default-layout.component.scss'],
  imports: [
    SidebarComponent,
    SidebarHeaderComponent,
    SidebarBrandComponent,
    SidebarNavComponent,
    SidebarFooterComponent,
    SidebarToggleDirective,
    SidebarTogglerDirective,
    ContainerComponent,
    DefaultFooterComponent,
    DefaultHeaderComponent,
    IconDirective,
    NgScrollbar,
    RouterOutlet,
    RouterLink,
    ShadowOnScrollDirective,
    TeduSharedModule
  ]
})
export class DefaultLayoutComponent implements OnInit {
  //public navItems = [...navItems];
  public navItems: INavData[] = [];

  constructor(
    private tokenService: TokenStorageService,
    private router: Router
  ) { }

  ngOnInit(): void {
    var user = this.tokenService.getUser();
    if (user == null) this.router.navigate([UrlConstants.LOGIN]);
    var permissions = JSON.parse(user?.permissions);

    for (var index = 0; index < navItems.length; index++) {

      const children = navItems[index].children ?? []; // list nav con -> lấy từ nav cha

      for (var childIndex = 0; childIndex < children.length; childIndex++) {

        const child = children[childIndex]; //nav con 

        // lấy policyName an toàn
        const policy = child.attributes?.['policyName'] as string | undefined;

        // nếu có policy mà user KHÔNG có quyền -> ẩn
        if (policy && !permissions.includes(policy)) {
          child.class = 'hidden';
        }
      }
    }
    this.navItems = navItems;
  }
}
