import { Header } from '../../../models';
import { IamLuigiContextService } from '../../../services';
import { StatusInfoPopoverComponent } from '../../status-info-popover';
import { DashboardGridComponent } from '../dashboard-grid/dashboard-grid.component';
import { DashboardSidebarComponent } from '../dashboard-sidebar/dashboard-sidebar.component';
import { dashboardLayoutsConfiguration } from './providers/flexible-layout-config';
import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  Input,
  OnInit,
  inject,
} from '@angular/core';
import {
  DynamicPage,
  DynamicPageHeader,
  DynamicPageTitle,
  FlexibleColumnLayout,
} from '@fundamental-ngx/ui5-webcomponents-fiori';
import { Tag } from '@fundamental-ngx/ui5-webcomponents/tag';
import { Title } from '@fundamental-ngx/ui5-webcomponents/title';
import { Toolbar } from '@fundamental-ngx/ui5-webcomponents/toolbar';
import { ToolbarButton } from '@fundamental-ngx/ui5-webcomponents/toolbar-button';
import type FCLLayoutType from '@ui5/webcomponents-fiori/dist/types/FCLLayout.js';

/** Layout values of the UI5 FlexibleColumnLayout. */
type FCLLayout = `${FCLLayoutType}`;

@Component({
  selector: 'app-dashboard',
  imports: [
    FlexibleColumnLayout,
    NgTemplateOutlet,
    DashboardSidebarComponent,
    DynamicPage,
    DynamicPageHeader,
    DynamicPageTitle,
    Tag,
    Title,
    Toolbar,
    ToolbarButton,
    DashboardGridComponent,
    StatusInfoPopoverComponent,
  ],
  standalone: true,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent implements OnInit {
  private luigiContextService = inject(IamLuigiContextService);

  layout: FCLLayout = 'OneColumn';
  sidebarEnabled = false;
  sidebarTitle = '';
  protected readonly layoutsConfiguration = dashboardLayoutsConfiguration;

  /**
   * Header that will be shown at the top of the dashboard
   */
  @Input() header!: Header;

  ngOnInit(): void {
    this.luigiContextService.contextObservable().subscribe((context) => {
      const sidebar = context.context?.dashboard?.sidebar;
      if (sidebar && Object.keys(sidebar).length > 0) {
        this.sidebarEnabled = true;
        this.layout = 'TwoColumnsStartExpanded';
        this.sidebarTitle = sidebar.title || '';
      }
    });
  }

  /**
   * Applies the requested layout. TwoColumnsMidExpanded (dragging the separator
   * or "Hide Info Panel") collapses the sidebar to OneColumn.
   */
  layoutChange(layout: FCLLayout) {
    if (layout === 'TwoColumnsMidExpanded') {
      this.layout = 'OneColumn';
    } else {
      this.layout = layout;
    }
  }

  isLayoutFullscreen() {
    return this.layout === 'OneColumn';
  }

  closeSidebar() {
    this.layout = 'OneColumn';
  }
}
