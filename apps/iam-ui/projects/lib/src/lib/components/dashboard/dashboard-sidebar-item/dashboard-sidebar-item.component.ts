import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import { BusyIndicator } from '@fundamental-ngx/ui5-webcomponents/busy-indicator';
import { Button } from '@fundamental-ngx/ui5-webcomponents/button';

@Component({
  selector: 'app-dashboard-sidebar-item',
  imports: [Button, BusyIndicator],
  standalone: true,
  templateUrl: './dashboard-sidebar-item.component.html',
  styleUrl: './dashboard-sidebar-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardSidebarItemComponent {
  collapsed = false;

  /**
   * The title of the sidebar item.
   */
  @Input({ required: true })
  title!: string;

  /**
   * Indicates whether the sidebar item is in a loading state.
   */
  @Input()
  loading = false;

  /**
   * Disables the edit button if set to `true`.
   */
  @Input()
  editDisabled = false;

  /**
   * List of roles allowed to trigger the callback action.
   */
  @Input()
  rolesAllowedForCallback: string[] = ['projectMember', 'projectAdmin'];

  /**
   * Emits an event when the edit action is triggered.
   */
  @Output()
  readonly editCallback = new EventEmitter<void>();

  callbackDefined() {
    return this.editCallback.observed;
  }

  toggleCollapse() {
    this.collapsed = !this.collapsed;
  }
}
