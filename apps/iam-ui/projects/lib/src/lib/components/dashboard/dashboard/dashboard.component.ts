import { CustomButton, Header } from '../../../models';
import { IamLuigiContextService } from '../../../services';
import { StatusInfoPopoverComponent } from '../../status-info-popover';
import { DashboardGridComponent } from '../dashboard-grid/dashboard-grid.component';
import { DashboardSidebarComponent } from '../dashboard-sidebar/dashboard-sidebar.component';
import { dashboardLayoutsConfiguration } from './providers/flexible-layout-config';
import { AsyncPipe, NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  inject,
} from '@angular/core';
import {
  DynamicPage,
  DynamicPageHeader,
  DynamicPageTitle,
  FlexibleColumnLayout,
} from '@fundamental-ngx/ui5-webcomponents-fiori';
import { Menu } from '@fundamental-ngx/ui5-webcomponents/menu';
import { MenuItem } from '@fundamental-ngx/ui5-webcomponents/menu-item';
import { SplitButton } from '@fundamental-ngx/ui5-webcomponents/split-button';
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
    SplitButton,
    Menu,
    MenuItem,
    DashboardGridComponent,
    AsyncPipe,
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
  deletionToolTip = 'Delete';
  noDeletionToolTip =
    "Since this product contains compliance-relevant data, you can't delete it.";
  protected readonly layoutsConfiguration = dashboardLayoutsConfiguration;

  /**
   * Header that will be shown at the top of the dashboard
   */
  @Input() header!: Header;

  /**
   * Indicates whether to show the edit button
   */
  @Input() showEditButton = true;

  /**
   * Indicates whether to show the automate button
   */
  @Input() showAutomateButton = false;

  /**
   * Indicates whether to show the delete button
   */
  @Input() showDeleteButton = true;

  /**
   * List of custom buttons that will be shown in the dashboard
   */
  @Input() customButtons: CustomButton[] = [];

  /**
   * Required policies to use the actions
   */
  @Input() manageRequiredPolicies: string[] = ['projectAdmin'];

  /**
   * Text that will be shown for the button
   */
  @Input() secondaryButtonText = '';

  @Output() readonly editClicked = new EventEmitter<void>();
  @Output() readonly automateClicked = new EventEmitter<void>();
  @Output() readonly deleteClicked = new EventEmitter<void>();
  @Output() readonly secondaryButtonClicked = new EventEmitter<void>();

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

  showEditWithSecondaryButton(
    showEditButton: boolean,
    secondaryButtonText: string,
  ): boolean {
    return (
      showEditButton &&
      typeof secondaryButtonText === 'string' &&
      secondaryButtonText !== ''
    );
  }

  showStandardEditButton(
    showEditButton: boolean,
    secondaryButtonText: string,
  ): boolean {
    return (
      showEditButton &&
      (secondaryButtonText === '' || typeof secondaryButtonText !== 'string')
    );
  }
}
