import { EventEmitter } from '@angular/core';
import { Subject } from 'rxjs';

/**
 * UI5 button design types (maps to `design` attribute on `ui5-button`).
 */
export type ButtonDesign =
  | 'Default'
  | 'Emphasized'
  | 'Transparent'
  | 'Positive'
  | 'Negative'
  | 'Attention';

/**
 * A custom button to be displayed in the header.
 */
export interface CustomButton {
  /**
   * If the button should be displayed or not. This can be used e.g.
   * for hiding the button if a user is not an administrator of a project.
   */
  show: Subject<boolean>;
  /**
   * Button design per UI5 Button design types
   */
  type: ButtonDesign;
  /**
   * Text of the button
   */
  label: string;
  /**
   * The testid attribute which will be used by E2E tests
   */
  testId: string;
  /**
   * The Event Emitter which will emit each time the button is pressed.
   * Subscribe to this method to react on button presses.
   */
  callback: EventEmitter<void>;
}
