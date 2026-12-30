import {
  DashboardCatalog,
  DashboardConfigKeyParams,
  readLayout,
  writeLayout,
} from '../../../utils';
import { Injectable } from '@angular/core';
import { DashboardLayout } from '@openmfp/ngx';

@Injectable({ providedIn: 'root' })
export class DashboardConfigService {
  read(
    params: DashboardConfigKeyParams,
    current: DashboardCatalog,
  ): DashboardLayout | null {
    return readLayout(params, current);
  }

  write(params: DashboardConfigKeyParams, layout: DashboardLayout): void {
    writeLayout(params, layout);
  }
}
