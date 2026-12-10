import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import type { Department, PersonOption } from './hrm.model';

const DEPARTMENTS_URL = '/api/hrm/departments';
const PEOPLE_URL = '/api/hrm/people';

@Injectable({ providedIn: 'root' })
export class HrmDirectoryApiService {
  private readonly http = inject(HttpClient);

  loadDepartments(): Observable<Department[]> {
    return this.http.get<Department[]>(DEPARTMENTS_URL);
  }

  loadPeople(): Observable<PersonOption[]> {
    return this.http.get<PersonOption[]>(PEOPLE_URL);
  }
}
