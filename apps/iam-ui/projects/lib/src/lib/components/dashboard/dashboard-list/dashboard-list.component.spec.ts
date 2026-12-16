import { DashboardListComponent } from './dashboard-list.component';
import { SvgConfigType } from './models/svg-config-type';
import {
  ComponentRef,
  Directive,
  NO_ERRORS_SCHEMA,
  OnInit,
  TemplateRef,
  ViewContainerRef,
  inject,
} from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { MockInstance } from 'vitest';

@Directive({ selector: '[requiredPolicies]', standalone: true })
class RequiredPoliciesDirectiveStub implements OnInit {
  private template = inject<TemplateRef<unknown>>(TemplateRef);
  private viewContainer = inject(ViewContainerRef);

  ngOnInit(): void {
    this.viewContainer.createEmbeddedView(this.template);
  }
}

describe('DashboardListComponent', () => {
  let component: DashboardListComponent;
  let fixture: ComponentFixture<DashboardListComponent>;
  let componentRef: ComponentRef<DashboardListComponent>;
  let consoleErrorSpy: MockInstance;

  beforeAll(() => {
    consoleErrorSpy = vi
      .spyOn(console, 'error')
      .mockImplementation(() => undefined);
  });

  afterAll(() => {
    consoleErrorSpy.mockRestore();
  });

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardListComponent],
      schemas: [NO_ERRORS_SCHEMA],
    })
      .overrideComponent(DashboardListComponent, {
        add: {
          imports: [RequiredPoliciesDirectiveStub],
          schemas: [NO_ERRORS_SCHEMA],
        },
      })
      .compileComponents();

    fixture = TestBed.createComponent(DashboardListComponent);
    component = fixture.componentInstance;
    componentRef = fixture.componentRef;
    componentRef.setInput('list', []);
    componentRef.setInput('noItemTitle', 'there are no foo items');
    componentRef.setInput('showByline', false);
    componentRef.setInput('svgConfigType', SvgConfigType.AvatarAlternate);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the no list correctly', () => {
    const illustratedMsg = fixture.debugElement.query(
      By.css('ui5-illustrated-message'),
    );
    expect(illustratedMsg).toBeTruthy();
    // titleText is set as a DOM property on the custom element (shadow DOM, not textContent)
    const titleText =
      illustratedMsg?.nativeElement?.titleText ??
      illustratedMsg?.nativeElement?.getAttribute?.('title-text');
    expect(titleText).toEqual('there are no foo items');
  });

  it.each([
    [SvgConfigType.AvatarAlternate, 'tnt/Avatar'],
    [SvgConfigType.NoApplicationsAlternate, 'tnt/NoApplications'],
  ])(
    'should map svgConfigType: %s to illustration name: %s',
    (svgConfigType, expectedName) => {
      componentRef.setInput('svgConfigType', svgConfigType);
      fixture.detectChanges();

      expect(component.illustrationName).toEqual(expectedName);
    },
  );
});
