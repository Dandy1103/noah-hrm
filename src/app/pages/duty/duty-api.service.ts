import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import type { DutyKind } from '../../core/hrm-location';
import type { DutyRecord } from './duty.model';

const DUTY_URLS: Record<DutyKind, string> = {
  attendance: '/api/hrm/attendance',
  leave: '/api/hrm/leave',
  overtime: '/api/hrm/overtime',
  trip: '/api/hrm/trips',
};

@Injectable({ providedIn: 'root' })
export class DutyApiService {
  private readonly http = inject(HttpClient);

  loadDutyRecords(kind: DutyKind): Observable<DutyRecord[]> {
    return this.http.get<DutyRecord[]>(DUTY_URLS[kind]);
  }

  createDutyRecord(kind: DutyKind, payload: Record<string, string>): Observable<unknown> {
    return this.http.post(DUTY_URLS[kind], payload);
  }

  updateDutyRecord(kind: DutyKind, id: number, payload: Record<string, string>): Observable<unknown> {
    return this.http.patch(`${DUTY_URLS[kind]}/${id}`, payload);
  }

  deleteDutyRecord(kind: DutyKind, id: number): Observable<unknown> {
    return this.http.delete(`${DUTY_URLS[kind]}/${id}`);
  }
}
