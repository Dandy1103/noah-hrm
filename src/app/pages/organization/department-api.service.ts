import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import type { DepartmentAccountPage, DepartmentPayload } from './department.model';

const DEPARTMENTS_URL = '/api/hrm/departments';
const ACCOUNTS_URL = '/api/hrm/accounts';

@Injectable({ providedIn: 'root' })
export class DepartmentApiService {
  private readonly http = inject(HttpClient);

  createDepartment(payload: DepartmentPayload): Observable<unknown> {
    return this.http.post(DEPARTMENTS_URL, payload);
  }

  updateDepartment(id: number, payload: DepartmentPayload): Observable<unknown> {
    return this.http.patch(`${DEPARTMENTS_URL}/${id}`, payload);
  }

  deleteDepartment(id: number): Observable<unknown> {
    return this.http.delete(`${DEPARTMENTS_URL}/${id}`);
  }

  loadAccounts(query: string, offset: number): Observable<DepartmentAccountPage> {
    const params = new HttpParams().set('q', query).set('offset', offset);
    return this.http.get<DepartmentAccountPage>(ACCOUNTS_URL, { params });
  }
}
