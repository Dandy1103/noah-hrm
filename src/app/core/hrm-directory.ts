import { HttpErrorResponse } from '@angular/common/http';
import { DestroyRef, Injectable, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { HrmAccess } from './hrm-access';
import { HrmDirectoryApiService } from './hrm-directory-api.service';
import type { Department, PersonOption } from './hrm.model';

export type { Department, PersonOption } from './hrm.model';

@Injectable({ providedIn: 'root' })
export class HrmDirectory {
  private readonly api = inject(HrmDirectoryApiService);
  private readonly access = inject(HrmAccess);
  private readonly destroyRef = inject(DestroyRef);
  private readonly departmentLoaded: Array<() => void> = [];
  private accountReload: (() => void) | null = null;

  readonly departments = signal<Department[]>([]);
  readonly people = signal<PersonOption[]>([]);
  readonly departmentLoading = signal(false);
  readonly departmentListError = signal('');
  readonly peopleError = signal('');

  whenDepartmentsLoaded(listener: () => void): void {
    this.departmentLoaded.push(listener);
  }

  whenAccountsShouldReload(reload: () => void): void {
    this.accountReload = reload;
  }

  reloadAccounts(): void {
    this.accountReload?.();
  }

  loadDepartments(): void {
    this.departmentLoading.set(true);
    this.departmentListError.set('');
    this.api.loadDepartments()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (departments) => {
          this.departmentLoading.set(false);
          this.departments.set(departments);
          for (const listener of this.departmentLoaded) listener();
        },
        error: (error: HttpErrorResponse) => {
          this.departmentLoading.set(false);
          if (error.status === 401) this.access.signIn();
          this.departmentListError.set('無法讀取部門，請稍後再試。');
        },
      });
  }

  loadPeople(): void {
    this.peopleError.set('');
    this.api.loadPeople().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (people) => this.people.set(people),
      error: (error: HttpErrorResponse) => {
        if (error.status === 401) this.access.signIn();
        this.peopleError.set('無法讀取員工名單，主管選單可能不完整。');
      },
    });
  }
}
