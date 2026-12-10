import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

interface HrmCapabilities {
  canManage: boolean;
}

interface DisplayNameResponse {
  displayName: string;
}

@Injectable({ providedIn: 'root' })
export class HrmAccessApiService {
  private readonly http = inject(HttpClient);

  loadCapabilities(): Observable<HrmCapabilities> {
    return this.http.get<HrmCapabilities>('/api/hrm/access');
  }

  loadEmployeeDisplayName(): Observable<DisplayNameResponse> {
    return this.http.get<DisplayNameResponse>('/api/me/employee');
  }

  loadSessionDisplayName(): Observable<DisplayNameResponse> {
    return this.http.get<DisplayNameResponse>('/api/session');
  }
}
