import { inject } from '@angular/core';
import { CanActivateFn, Router, Routes } from '@angular/router';
import { createNoahRemoteRoutes } from '@dandy1103/ui';
import { createSessionCheck } from '@dandy1103/common';
import { DutyPageComponent } from './pages/duty/duty-page/duty-page.component';
import { EmployeesComponent } from './pages/employees/employees/employees.component';
import { OrganizationComponent } from './pages/organization/organization/organization.component';
import { HrmAccess } from './core/hrm-access';
import { HRM_ROOT, hrmPageQuery, hrmSectionFromLocation } from './core/hrm-location';

const dutyRoutes = ['attendance', 'leave', 'overtime', 'trip'].flatMap((kind) => [
  { path: `${kind}/new`, component: DutyPageComponent },
  { path: `${kind}/:recordId/edit`, component: DutyPageComponent },
  { path: kind, component: DutyPageComponent },
]);

export const signedIn = createSessionCheck({ reuseResult: true, redirectOnNetworkError: true });

const redirectLegacyHrmRoute: CanActivateFn = () => {
  const section = new URLSearchParams(location.search).get('section');
  if (!section) return true;
  const router = inject(Router);
  return router.createUrlTree([HRM_ROOT, hrmSectionFromLocation()], {
    queryParams: {
      page: hrmSectionFromLocation() === 'employees' ? hrmPageQuery() : null,
      section: null,
    },
  });
};

const routes: Routes = [
  { path: '', canActivate: [signedIn, redirectLegacyHrmRoute], children: [
    { path: '', pathMatch: 'full', redirectTo: 'employees' },
    { path: 'employees/new', component: EmployeesComponent },
    { path: 'employees/:employeeNumber/edit', component: EmployeesComponent },
    { path: 'employees/:employeeNumber', component: EmployeesComponent },
    { path: 'employees', component: EmployeesComponent },
    { path: 'organization/new', component: OrganizationComponent },
    { path: 'organization/:departmentId/edit', component: OrganizationComponent },
    { path: 'organization', component: OrganizationComponent },
    ...dutyRoutes,
    { path: '**', redirectTo: 'employees' },
  ]},
];

export const remoteRoutes = createNoahRemoteRoutes(routes, () => {
  const access = inject(HrmAccess);
  return {
    state: access.loadState,
    loadingMessage: '正在確認人資權限…',
    forbiddenMessage: '請用有人資權限的帳號登入。',
    errorMessage: access.accessError(),
    signIn: () => access.signIn(),
    retry: () => access.reloadPage(),
  };
});

export { HRM_ROOT };
