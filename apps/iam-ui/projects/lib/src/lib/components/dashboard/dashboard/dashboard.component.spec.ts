import { IContextMessage, IamLuigiContextService } from '../../../services';
import { DashboardComponent } from './dashboard.component';
import { TestBed } from '@angular/core/testing';
import { MockService } from 'ng-mocks';
import { of } from 'rxjs';

describe('DashboardComponent', () => {
  let luigiContextService: IamLuigiContextService;
  let component: DashboardComponent;

  beforeEach(() => {
    luigiContextService = MockService(IamLuigiContextService);

    component = TestBed.configureTestingModule({
      providers: [
        { provide: IamLuigiContextService, useValue: luigiContextService },
      ],
    }).runInInjectionContext(() => new DashboardComponent());
  });

  describe('ngOnInit', () => {
    it('should set sidebarEnabled to true and set layout to TwoColumnsStartExpanded if sidebar is present in context', function () {
      // given
      luigiContextService.contextObservable = () =>
        of({
          context: {
            dashboard: {
              sidebar: { title: 'sidebar title' },
            },
          },
        } as unknown as IContextMessage);

      // when
      component.ngOnInit();

      // then
      expect(component.sidebarEnabled).toBeTruthy();
      expect(component.layout).toEqual('TwoColumnsStartExpanded');
      expect(component.sidebarTitle).toEqual('sidebar title');
    });

    it('should set sidebarEnabled to false if sidebar is not present in context', function () {
      // given
      luigiContextService.contextObservable = () =>
        of({
          context: {
            dashboard: {},
          },
        } as unknown as IContextMessage);

      // when
      component.ngOnInit();

      // then
      expect(component.sidebarEnabled).toBeFalsy();
      expect(component.layout).toEqual('OneColumn');
    });
  });

  describe('Handle layout', () => {
    it('should set layout to the provided value if the value is not TwoColumnsMidExpanded', function () {
      // given
      component.layout = 'TwoColumnsStartExpanded';
      const layout = 'ThreeColumnsMidExpanded';

      // when
      component.layoutChange(layout);

      // then
      expect(component.layout).toEqual(layout);
    });

    it('should set layout to OneColumn if the value is TwoColumnsMidExpanded', function () {
      // given
      component.layout = 'ThreeColumnsMidExpanded';
      const layout = 'TwoColumnsMidExpanded';

      // when
      component.layoutChange(layout);

      // then
      expect(component.layout).toEqual('OneColumn');
    });

    it('should set layout to TwoColumnsStartExpanded', function () {
      // when
      component.closeSidebar();

      // then
      expect(component.layout).toEqual('OneColumn');
    });
  });
});
