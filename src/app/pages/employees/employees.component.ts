import {
  NoahButtonComponent,
  NoahIconButtonComponent,
  NoahInputComponent,
  NoahPageHeadingComponent,
  NoahPagerComponent,
  NoahSelectComponent,
  NoahSpinnerComponent,
  NoahTableComponent,
  NoahTableFieldsComponent,
  NoahTableHeaderComponent,
  NoahTableRowsComponent,
} from '@dandy1103/ui';
import type { NoahTableFieldRow, NoahTableHeader, NoahTableRow } from '@dandy1103/ui';
import { Component, computed, inject } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { hrmScreenFromLocation } from '../../core/hrm-location';
import { EmployeeDialogComponent } from './employee-dialog/employee-dialog.component';
import { EmployeeStore } from './employee.store';
import { EmployeeRestoreDialogComponent } from './employee-restore-dialog/employee-restore-dialog.component';

const REPORTS_TABLE_HEADERS: NoahTableHeader[] = ['員工編號', '姓名', '職稱', '狀態'];
const RECENT_TABLE_HEADERS: NoahTableHeader[] = ['類型', '日期', '內容'];

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [
    NoahInputComponent,
    NoahPageHeadingComponent,
    NoahButtonComponent,
    NoahIconButtonComponent,
    NoahPagerComponent,
    NoahSelectComponent,
    NoahSpinnerComponent,
    ReactiveFormsModule,
    RouterLink,
    NoahTableComponent,
    NoahTableHeaderComponent,
    NoahTableFieldsComponent,
    NoahTableRowsComponent,
    EmployeeDialogComponent,
    EmployeeRestoreDialogComponent,
  ],
  templateUrl: './employees.component.html',
  host: { class: 'u-block' },
})
export class EmployeesComponent {
  readonly store = inject(EmployeeStore);
  readonly reportsHeaders = REPORTS_TABLE_HEADERS;
  readonly recentHeaders = RECENT_TABLE_HEADERS;
  readonly personFields = computed((): NoahTableFieldRow[] => {
    const account = this.store.selectedAccount();
    if (!account) return [];
    const department = this.store.personDepartment(account);
    const hiredOn = this.store.formatDate(account.hiredOn);
    const bornOn = this.store.formatDate(account.bornOn);
    const ageLabel = this.store.ageLabel(account.bornOn);
    return [
      { label: '姓名', value: this.store.personName(account), colspan: 3 },
      [
        { label: '部門', value: account.department || '—' },
        { label: '職稱', value: account.jobTitle || '—' },
      ],
      [
        { label: '雇用型態', value: this.store.employmentLabel(account.employmentType) },
        {
          label: '到職日',
          value: account.hiredOn ? `${hiredOn}（${this.store.tenureLabel(account.hiredOn)}）` : hiredOn,
        },
      ],
      [
        { label: '生日', value: ageLabel ? `${bornOn}（${ageLabel}）` : bornOn },
        { label: '直屬主管', value: account.managerName || '—' },
      ],
      [
        { label: '權限', value: this.store.roleLabel(account.role) },
        { label: '電子郵件', value: account.email || '—' },
      ],
      [
        { label: '上級部門', value: department?.parentName || '—' },
        { label: '部門主管', value: department?.headName || '—' },
      ],
      { label: '部門人數', value: department?.employeeCount ?? '—', colspan: 3 },
    ];
  });
  readonly reportRows = computed((): NoahTableRow[] =>
    this.store.reports().map((report) => ({
      key: report.employeeNumber,
      cells: [
        report.employeeNumber,
        { text: report.displayName, route: this.store.personRoute(report) },
        report.jobTitle || '—',
        report.status === 'inactive' ? '已停用' : '在職',
      ],
    }))
  );
  readonly recentRows = computed((): NoahTableRow[] =>
    this.store.recent().map((line, index) => ({
      key: index,
      cells: [line.kind, line.when, line.detail],
    }))
  );

  constructor() {
    this.store.loadInitial();
    this.store.initializeRoute(hrmScreenFromLocation(), () => true);
  }
}
