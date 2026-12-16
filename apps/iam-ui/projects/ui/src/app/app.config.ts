import { routes } from './app.routes';
import { initializeMatomo } from './initialize-matomo';
import { provideHttpClient, withXhr } from '@angular/common/http';
import {
  ApplicationConfig,
  provideAppInitializer,
  provideZonelessChangeDetection,
} from '@angular/core';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { provideRouter, withHashLocation } from '@angular/router';
import { setTheme } from '@ui5/webcomponents-base/dist/config/Theme.js';
import { provideNamedApollo } from 'apollo-angular';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideNamedApollo(() => ({})),
    provideRouter(routes, withHashLocation()),
    provideHttpClient(withXhr()),
    provideNoopAnimations(),
    provideAppInitializer(() => {
      const initializerFn = initializeMatomo();
      initializerFn();
    }),
    provideAppInitializer(() => {
      document.body.classList.add('ui5-content-density-compact');
      const urlParams = new URLSearchParams(window.location.search);
      const theme = urlParams.get('sap-theme');
      if (theme) {
        void setTheme(theme);
      }
    }),
  ],
};
