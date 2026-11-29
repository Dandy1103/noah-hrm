import { NoahButtonComponent, NoahIconButtonComponent, NoahPageHeadingComponent, NoahTableComponent } from '@dandy1103/ui';
import { Component, inject } from '@angular/core';
import { DepartmentDialogComponent } from '../department-dialog/department-dialog.component';
import { DepartmentScreen } from '../department-screen';

@Component({
  selector: 'app-organization',
  standalone: true,
  imports: [NoahPageHeadingComponent, NoahButtonComponent, NoahIconButtonComponent, NoahTableComponent, DepartmentDialogComponent],
  templateUrl: './organization.component.html',
  styleUrl: '../../../app.component.scss',
})
export class OrganizationComponent {
  readonly screen = inject(DepartmentScreen);
}
