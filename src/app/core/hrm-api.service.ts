import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import type {
  AccountPage,
  Department,
  DepartmentPayload,
  DutyRecord,
  DutySnippet,
  EmployeeAccount,
  EmployeeProfilePayload,
  PersonOption,
} from './hrm.model';
import type { DutyKind } from './hrm-location';

const DEPARTMENTS_URL = '/api/hrm/departments';
const PEOPLE_URL = '/api/hrm/people';
const ACCOUNTS_URL = '/api/hrm/accounts';
const DUTY_URLS: Record<DutyKind, string> = {
  attendance: '/api/hrm/attendance',
  leave: '/api/hrm/leave',
  overtime: '/api/hrm/overtime',
  trip: '/api/hrm/trips',
};

@Injectable({ providedIn: 'root' })
export class HrmApiService {
  private readonly http = inject(HttpClient);

  loadDepartments(): Observable<Department[]> {
    return this.http.get<Department[]>(DEPARTMENTS_URL);
  }

  createDepartment(payload: DepartmentPayload): Observable<unknown> {
    return this.http.post(DEPARTMENTS_URL, payload);
  }

  updateDepartment(id: number, payload: DepartmentPayload): Observable<unknown> {
    return this.http.patch(`${DEPARTMENTS_URL}/${id}`, payload);
  }

  deleteDepartment(id: number): Observable<unknown> {
    return this.http.delete(`${DEPARTMENTS_URL}/${id}`);
  }

  loadPeople(): Observable<PersonOption[]> {
    return this.http.get<PersonOption[]>(PEOPLE_URL);
  }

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

  loadDutyRecords(kind: DutyKind): Observable<DutyRecord[]> {
    return this.http.get<DutyRecord[]>(this.dutyUrl(kind));
  }

  createDutyRecord(kind: DutyKind, payload: Record<string, string>): Observable<unknown> {
    return this.http.post(this.dutyUrl(kind), payload);
  }

  updateDutyRecord(kind: DutyKind, id: number, payload: Record<string, string>): Observable<unknown> {
    return this.http.patch(`${this.dutyUrl(kind)}/${id}`, payload);
  }

  deleteDutyRecord(kind: DutyKind, id: number): Observable<unknown> {
    return this.http.delete(`${this.dutyUrl(kind)}/${id}`);
  }

  loadDutySnippets(kind: DutyKind): Observable<DutySnippet[]> {
    return this.http.get<DutySnippet[]>(this.dutyUrl(kind));
  }

  private accountUrl(account: EmployeeAccount): string {
    return `${ACCOUNTS_URL}/${encodeURIComponent(account.employeeNumber)}`;
  }

  private dutyUrl(kind: DutyKind): string {
    return DUTY_URLS[kind];
  }
}
