import { ObjectStatusType, StatusInfo, StatusItem } from '../../models';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { Button } from '@fundamental-ngx/ui5-webcomponents/button';
import { Icon } from '@fundamental-ngx/ui5-webcomponents/icon';
import { List } from '@fundamental-ngx/ui5-webcomponents/list';
import { ListItemStandard } from '@fundamental-ngx/ui5-webcomponents/list-item-standard';
import { ResponsivePopover } from '@fundamental-ngx/ui5-webcomponents/responsive-popover';
import { Tag } from '@fundamental-ngx/ui5-webcomponents/tag';
import { Title } from '@fundamental-ngx/ui5-webcomponents/title';

/** Maps our internal status type to UI5 Tag design values. */
function toTagDesign(
  status: ObjectStatusType | undefined,
): 'Positive' | 'Negative' | 'Critical' | 'Information' | 'Neutral' {
  switch (status) {
    case 'positive':
      return 'Positive';
    case 'negative':
      return 'Negative';
    case 'critical':
      return 'Critical';
    case 'information':
      return 'Information';
    default:
      return 'Neutral';
  }
}

@Component({
  selector: 'app-status-info-popover',
  imports: [
    ResponsivePopover,
    Tag,
    Icon,
    List,
    ListItemStandard,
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
  protected opener = 'status-info-popover-opener';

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

  get tagDesign():
    'Positive' | 'Negative' | 'Critical' | 'Information' | 'Neutral' {
    return toTagDesign(
      this.statusInformation.status ?? this.statusInformation.items[0]?.status,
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

  selectItem(item: StatusItem): void {
    this.selectedItem = item;
  }

  showItemList(): void {
    this.selectedItem = null;
  }

  protected toTagDesign = toTagDesign;
}
