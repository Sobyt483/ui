import { AvatarComponent as IAMAvatarComponent } from '../../avatar';
import { ListItem } from './models/list-item';
import { SvgConfigType } from './models/svg-config-type';
import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import { IllustratedMessage } from '@fundamental-ngx/ui5-webcomponents-fiori';
import { Avatar } from '@fundamental-ngx/ui5-webcomponents/avatar';
import { BusyIndicator } from '@fundamental-ngx/ui5-webcomponents/busy-indicator';
import { Button } from '@fundamental-ngx/ui5-webcomponents/button';
import { Icon } from '@fundamental-ngx/ui5-webcomponents/icon';
import { List } from '@fundamental-ngx/ui5-webcomponents/list';
import { ListItemStandard } from '@fundamental-ngx/ui5-webcomponents/list-item-standard';

/** Maps our SvgConfigType enum to UI5 illustration names. */
function toIllustrationName(type: SvgConfigType): string {
  return type === SvgConfigType.AvatarAlternate
    ? 'tnt/Avatar'
    : 'tnt/NoApplications';
}

@Component({
  selector: 'app-dashboard-list',
  imports: [
    List,
    ListItemStandard,
    Avatar,
    IAMAvatarComponent,
    Icon,
    IllustratedMessage,
    Button,
    BusyIndicator,
    NgTemplateOutlet,
  ],
  standalone: true,
  templateUrl: './dashboard-list.component.html',
  styleUrl: './dashboard-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardListComponent {
  /**
   * List of items to display.
   */
  @Input({ required: true }) list: ListItem[] = [];

  /**
   * Title displayed when there are no items.
   */
  @Input({ required: true }) noItemTitle!: string;

  /**
   * Boolean that indicates whether to show the byline text for list items.
   */
  @Input({ required: true }) showByline!: boolean;

  /**
   * Label for the add button.
   */
  @Input() addLabel = 'Add';

  /**
   * Boolean that indicates whether the action button is disabled.
   */
  @Input() actionDisabled = false;

  /**
   * Tooltip text displayed when the action button is disabled.
   */
  @Input() actionDisabledTooltip?: string;

  /**
   * Text displayed when there are no items in the list.
   */
  @Input() noItemText = 'They will appear here once added.';

  /**
   * SVG configuration type to pick the appropriate illustration.
   */
  // eslint-disable-next-line @angular-eslint/no-input-rename
  @Input({ required: true, alias: 'svgConfigType' })
  svgConfigType!: SvgConfigType;

  /**
   * Roles allowed to trigger the add callback.
   */
  @Input() rolesAllowedForAddCallback: string[] = ['projectAdmin'];

  /**
   * Event emitted when the add button is clicked.
   */
  @Output() readonly addCallback = new EventEmitter<void>();

  get illustrationName(): string {
    return toIllustrationName(this.svgConfigType);
  }

  handleClick(event: Event, link?: string): void {
    if (!link) {
      event.preventDefault();
    }
  }
}
