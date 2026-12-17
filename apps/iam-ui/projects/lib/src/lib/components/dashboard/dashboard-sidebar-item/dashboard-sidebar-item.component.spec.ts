import { DashboardSidebarItemComponent } from './dashboard-sidebar-item.component';

describe('DashboardSidebarItemComponent', () => {
  let component: DashboardSidebarItemComponent;

  beforeEach(() => {
    component = new DashboardSidebarItemComponent();
  });

  it('should toggle collapsed', () => {
    // given
    component.collapsed = false;

    // when
    component.toggleCollapse();

    // then
    expect(component.collapsed).toBeTruthy();
  });
});
