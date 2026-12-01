import { NoahButtonComponent, NoahIconButtonComponent, NoahInputComponent, NoahPageHeadingComponent, NoahPagerComponent, NoahSelectComponent, NoahSpinnerComponent, NoahTableComponent } from '@dandy1103/ui';
import { Component, inject } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { hrmScreenFromLocation } from '../../../core/hrm-location';
import { EmployeeDialogComponent } from '../employee-dialog/employee-dialog.component';
import { EmployeeStore } from '../employee.store';
import { EmployeeRestoreDialogComponent } from '../employee-restore-dialog/employee-restore-dialog.component';

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [NoahInputComponent, NoahPageHeadingComponent, NoahButtonComponent, NoahIconButtonComponent, NoahPagerComponent, NoahSelectComponent, NoahSpinnerComponent, ReactiveFormsModule, RouterLink, NoahTableComponent, EmployeeDialogComponent, EmployeeRestoreDialogComponent],
  templateUrl: './employees.component.html',
  host: { class: 'u-block' },
})
export class EmployeesComponent {
  readonly store = inject(EmployeeStore);

  constructor() {
    this.store.loadInitial();
    this.store.initializeRoute(hrmScreenFromLocation(), () => true);
  }
}
