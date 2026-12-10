import { NoahButtonComponent, NoahDatePickerComponent, NoahDialogComponent, NoahInputComponent, NoahSelectComponent } from '@dandy1103/ui';
import { Component, inject } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { EmployeeStore } from '../employee.store';

@Component({
  selector: 'app-employee-dialog',
  standalone: true,
  imports: [NoahButtonComponent, NoahDatePickerComponent, NoahDialogComponent, NoahInputComponent, NoahSelectComponent, ReactiveFormsModule],
  templateUrl: './employee-dialog.component.html',
  host: { class: 'u-block' },
})
export class EmployeeDialogComponent {
  readonly store = inject(EmployeeStore);
}
