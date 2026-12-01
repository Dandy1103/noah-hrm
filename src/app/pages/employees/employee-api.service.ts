import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import type { DutyKind } from '../../core/hrm-location';
import type {
  AccountPage,
  DutySnippet,
  EmployeeAccount,
  EmployeeProfilePayload,
} from './employee.model';

const ACCOUNTS_URL = '/api/hrm/accounts';
const DUTY_URLS: Record<DutyKind, string> = {
  attendance: '/api/hrm/attendance',
  leave: '/api/hrm/leave',
  overtime: '/api/hrm/overtime',
  trip: '/api/hrm/trips',
};

@Injectable({ providedIn: 'root' })
export class EmployeeApiService {
  private readonly http = inject(HttpClient);

  loadAccounts(query: string, offset: number): Observable<AccountPage> {
    const params = new HttpParams().set('q', query).set('offset', offset);
    return this.http.get<AccountPage>(ACCOUNTS_URL, { params });
  }

  loadNextEmployeeNumber(): Observable<{ employeeNumber: string }> {
    return this.http.get<{ employeeNumber: string }>(`${ACCOUNTS_URL}/next-number`);
  }

  createEmployee(payload: EmployeeProfilePayload & { employeeNumber: string; nationalId: string }): Observable<unknown> {
    return this.http.post(ACCOUNTS_URL, payload);
  }

  updateEmployee(
    account: EmployeeAccount,
    payload: EmployeeProfilePayload & { role: EmployeeAccount['role']; nationalId: string },
  ): Observable<unknown> {
    return this.http.patch(this.accountUrl(account), payload);
  }

  disableEmployee(account: EmployeeAccount): Observable<unknown> {
    return this.http.delete(this.accountUrl(account));
  }

  restoreEmployee(
    account: EmployeeAccount,
    payload: { nationalId: string; initialPassword: string },
  ): Observable<unknown> {
    return this.http.post(`${this.accountUrl(account)}/restore`, payload);
  }

  loadDutySnippets(kind: DutyKind): Observable<DutySnippet[]> {
    return this.http.get<DutySnippet[]>(DUTY_URLS[kind]);
  }

  private accountUrl(account: EmployeeAccount): string {
    return `${ACCOUNTS_URL}/${encodeURIComponent(account.employeeNumber)}`;
  }
}
