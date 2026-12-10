import { NoahButtonComponent, NoahDialogComponent, NoahInputComponent, NoahSelectComponent } from '@dandy1103/ui';
import { Component, inject } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { DepartmentStore } from '../department.store';

@Component({
  selector: 'app-department-dialog',
  standalone: true,
  imports: [NoahButtonComponent, NoahDialogComponent, NoahInputComponent, NoahSelectComponent, ReactiveFormsModule],
  templateUrl: './department-dialog.component.html',
  host: { class: 'u-block' },
})
export class DepartmentDialogComponent {
  readonly store = inject(DepartmentStore);
}
