import { HttpErrorResponse } from '@angular/common/http';
import { DestroyRef, Injectable, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { HrmAccessApiService } from './hrm-access-api.service';

export type HrmRemoteState = 'loading' | 'ready' | 'login' | 'forbidden' | 'error';

@Injectable({ providedIn: 'root' })
export class HrmAccess {
  private readonly api = inject(HrmAccessApiService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly loginParams = new URLSearchParams(location.search);
  private started = false;

  readonly signInError = this.loginParams.get('authError');
  readonly signedOut = this.loginParams.get('signedOut') === '1';
  readonly loginUrl = '/auth/login?' + new URLSearchParams({
    next: this.signInError || this.signedOut ? this.loginParams.get('next') ?? '/' : location.pathname + location.search,
  });
  readonly access = signal<'loading' | 'allowed' | 'signed-out' | 'denied' | 'unavailable'>('loading');
  readonly loadState = computed<HrmRemoteState>(() => {
    const state = this.access();
    if (state === 'allowed') return 'ready';
    if (state === 'signed-out') return 'login';
    if (state === 'denied') return 'forbidden';
    if (state === 'unavailable') return 'error';
    return 'loading';
  });
  readonly canManage = signal(false);
  readonly displayName = signal('');
  readonly accessError = signal('請稍後重新整理。');

  start(onAllowed: () => void): void {
    if (this.started) return;
    this.started = true;
    this.api.loadCapabilities().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (capabilities) => {
        this.canManage.set(capabilities.canManage);
        this.access.set('allowed');
        this.loadDisplayName();
        onAllowed();
      },
      error: (error: HttpErrorResponse) => {
        if (error.status === 401) {
          this.signIn();
          return;
        }
        if (error.status === 403) {
          this.access.set('denied');
          this.loadDisplayName();
          return;
        }
        this.access.set('unavailable');
      },
    });
  }

  loadDisplayName(): void {
    this.api.loadEmployeeDisplayName().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (employee) => this.displayName.set(employee.displayName),
      error: () => {
        this.api.loadSessionDisplayName().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
          next: (user) => this.displayName.set(user.displayName),
          error: () => this.displayName.set(''),
        });
      },
    });
  }

  signIn(): void {
    if (this.signInError === 'unavailable' || this.signInError === 'signin') this.access.set('signed-out');
    else location.replace(this.loginUrl);
  }

  reloadPage(): void {
    location.reload();
  }
}
