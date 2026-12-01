import { NoahButtonComponent, NoahIconButtonComponent, NoahPageHeadingComponent, NoahTableComponent, NoahTreeIndentDirective } from '@dandy1103/ui';
import { Component, inject } from '@angular/core';
import { DepartmentDialogComponent } from '../department-dialog/department-dialog.component';
import { DepartmentStore } from '../department.store';
import { hrmScreenFromLocation } from '../../../core/hrm-location';

@Component({
  selector: 'app-organization',
  standalone: true,
  imports: [NoahPageHeadingComponent, NoahButtonComponent, NoahIconButtonComponent, NoahTableComponent, NoahTreeIndentDirective, DepartmentDialogComponent],
  templateUrl: './organization.component.html',
  host: { class: 'u-block' },
})
export class OrganizationComponent {
  readonly store = inject(DepartmentStore);

  constructor() {
    this.store.initializeRoute(hrmScreenFromLocation());
  }
}
