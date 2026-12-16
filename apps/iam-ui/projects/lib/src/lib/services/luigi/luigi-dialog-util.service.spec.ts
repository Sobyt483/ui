import { LuigiClient } from './luigi-client.service';
import { DialogLike, LuigiDialogUtil } from './luigi-dialog-util.service';
import { TestBed } from '@angular/core/testing';
import { MockProvider } from 'ng-mocks';
import { Subject } from 'rxjs';

describe('LuigiDialogUtil', () => {
  let luigiDialogUtil: LuigiDialogUtil;
  let luigiClient: LuigiClient;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        MockProvider(LuigiClient, {
          uxManager: vi.fn().mockReturnValue({
            addBackdrop: vi.fn(),
            removeBackdrop: vi.fn(),
          }),
        }),
      ],
    });

    luigiClient = TestBed.inject(LuigiClient);
    luigiDialogUtil = TestBed.inject(LuigiDialogUtil);
  });

  it('should manage luigi backdrops', async () => {
    const afterClosed = new Subject<unknown>();
    const dialogRef: DialogLike = { afterClosed };

    const dialogOpened = vi.fn();
    const dialogClosed = vi.fn();
    luigiDialogUtil['dialogOpened'] = dialogOpened;
    luigiDialogUtil['dialogClosed'] = dialogClosed;

    luigiDialogUtil.manageLuigiBackdrops(dialogRef);

    expect(dialogOpened).toHaveBeenCalledTimes(1);

    afterClosed.next({});
    await Promise.resolve();

    expect(dialogClosed).toHaveBeenCalledTimes(1);

    afterClosed.next(() => {
      throw 'foo';
    });
    await Promise.resolve();
    expect(dialogClosed).toHaveBeenCalledTimes(2);
  });

  it('should count up', () => {
    luigiDialogUtil['dialogOpened']();

    expect(luigiDialogUtil['dialogOpenCounter']).toEqual(1);
    expect(luigiClient.uxManager().addBackdrop).toHaveBeenCalled();
  });

  it('should count down and call removeBackdrop', () => {
    luigiDialogUtil['dialogOpenCounter'] = 1;

    luigiDialogUtil['dialogClosed']();

    expect(luigiDialogUtil['dialogOpenCounter']).toEqual(0);
    expect(luigiClient.uxManager().removeBackdrop).toHaveBeenCalled();
  });

  it('should count down and call not removeBackdrop', () => {
    luigiDialogUtil['dialogOpenCounter'] = 2;

    luigiDialogUtil['dialogClosed']();

    expect(luigiDialogUtil['dialogOpenCounter']).toEqual(1);
    expect(luigiClient.uxManager().removeBackdrop).not.toHaveBeenCalled();
  });
});
