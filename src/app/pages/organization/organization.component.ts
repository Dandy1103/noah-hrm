import {
  NoahButtonComponent,
  NoahIconButtonComponent,
  NoahPageHeadingComponent,
  NoahTableComponent,
  NoahTableHeaderComponent,
  NoahTreeIndentDirective,
} from '@dandy1103/ui';
import type { NoahTableHeader } from '@dandy1103/ui';
import { Component, inject } from '@angular/core';
import { DepartmentDialogComponent } from './department-dialog/department-dialog.component';
import { DepartmentStore } from './department.store';
import { hrmScreenFromLocation } from '../../core/hrm-location';

const ORGANIZATION_TABLE_HEADERS: NoahTableHeader[] = ['部門', '主管', '人數', '操作'];

@Component({
  selector: 'app-organization',
  standalone: true,
  imports: [
    NoahPageHeadingComponent,
    NoahButtonComponent,
    NoahIconButtonComponent,
    NoahTableComponent,
    NoahTableHeaderComponent,
    NoahTreeIndentDirective,
    DepartmentDialogComponent,
  ],
  templateUrl: './organization.component.html',
  host: { class: 'u-block' },
})
export class OrganizationComponent {
  readonly store = inject(DepartmentStore);
  readonly tableHeaders = ORGANIZATION_TABLE_HEADERS;

  constructor() {
    this.store.initializeRoute(hrmScreenFromLocation());
  }
}
