import { StatusInfo, StatusItem } from '../../models';
import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { Button } from '@fundamental-ngx/ui5-webcomponents/button';
import { Icon } from '@fundamental-ngx/ui5-webcomponents/icon';
import { List } from '@fundamental-ngx/ui5-webcomponents/list';
import { ListItemCustom } from '@fundamental-ngx/ui5-webcomponents/list-item-custom';
import { ResponsivePopover } from '@fundamental-ngx/ui5-webcomponents/responsive-popover';
import { Tag } from '@fundamental-ngx/ui5-webcomponents/tag';
import { Title } from '@fundamental-ngx/ui5-webcomponents/title';

@Component({
  selector: 'app-status-info-popover',
  imports: [
    ResponsivePopover,
    Tag,
    Icon,
    List,
    ListItemCustom,
    NgTemplateOutlet,
    Button,
    Title,
  ],
  standalone: true,
  templateUrl: './status-info-popover.component.html',
  styleUrl: './status-info-popover.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StatusInfoPopoverComponent {
  selectedItem: StatusItem | null = null;
  protected statusInformation!: StatusInfo;
  protected popoverOpen = false;
  protected opener?: HTMLElement;

  /**
   * Sets the status information and determines the selected item.
   * If there is only one item in `statusInformation.items`, it is automatically selected; otherwise, no item is selected.
   *
   * @param value - The status information containing a list of items.
   */
  @Input({ required: true })
  set statusInfo(value: StatusInfo) {
    this.statusInformation = value;
    this.selectedItem =
      this.statusInformation.items.length === 1
        ? this.statusInformation.items[0]
        : null;
  }

  get tagDesign(): StatusItem['status'] {
    return (
      this.statusInformation.status ??
      this.statusInformation.items[0]?.status ??
      'Neutral'
    );
  }

  get glyph(): string {
    return (
      this.statusInformation.glyph || this.statusInformation.items[0]?.glyph
    );
  }

  get label(): string {
    const { label, items } = this.statusInformation;
    return label ? `${label} (${items.length})` : (items[0]?.header ?? '');
  }

  togglePopover(event: Event): void {
    event.stopPropagation();
    this.opener = event.currentTarget as HTMLElement;
    this.popoverOpen = !this.popoverOpen;
  }

  closePopover(): void {
    this.popoverOpen = false;
  }

  selectItem(item: StatusItem): void {
    this.selectedItem = item;
  }

  showItemList(): void {
    this.selectedItem = null;
  }
}
