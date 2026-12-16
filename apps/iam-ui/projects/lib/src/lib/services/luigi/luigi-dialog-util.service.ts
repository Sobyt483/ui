import { LuigiClient } from './luigi-client.service';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

/** Minimal interface representing a dialog reference with an observable that fires on close. */
export interface DialogLike {
  afterClosed: Observable<unknown>;
}

@Injectable({
  providedIn: 'root',
})
export class LuigiDialogUtil {
  private luigiClient = inject(LuigiClient);

  /**
   * Subscribes to the dialogRef.afterClosed observable to add / remove the backdrops
   * provided by luigi clients ux manager.
   * @param dialogRef The dialog reference to apply backdrops to.
   */
  manageLuigiBackdrops(dialogRef: DialogLike): void {
    this.dialogOpened();
    dialogRef.afterClosed.subscribe({
      next: () => {
        this.dialogClosed();
      },
      error: () => {
        this.dialogClosed();
      },
    });
  }

  private dialogOpenCounter = 0;

  private dialogOpened() {
    this.dialogOpenCounter++;
    this.luigiClient.uxManager().addBackdrop();
  }

  private dialogClosed() {
    this.dialogOpenCounter--;
    if (this.dialogOpenCounter <= 0) {
      this.dialogOpenCounter = 0;
      this.luigiClient.uxManager().removeBackdrop();
    }
  }
}
