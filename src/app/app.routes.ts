import { inject } from '@angular/core';
import { CanActivateFn, Router, Routes } from '@angular/router';
import { createNoahRemoteRoutes } from '@dandy1103/ui';
import { createSessionCheck } from '@dandy1103/common';
import { DutyComponent } from './pages/duty/duty.component';
import { EmployeesComponent } from './pages/employees/employees.component';
import { OrganizationComponent } from './pages/organization/organization.component';
import { HrmAccess } from './core/hrm-access';
import { HRM_ROOT, hrmPageQuery, hrmSectionFromLocation } from './core/hrm-location';
import { HrmDirectory } from './core/hrm-directory';

const dutyRoutes = ['attendance', 'leave', 'overtime', 'trip'].flatMap((kind) => [
  { path: `${kind}/new`, component: DutyComponent },
  { path: `${kind}/:recordId/edit`, component: DutyComponent },
  { path: kind, component: DutyComponent },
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
  const directory = inject(HrmDirectory);
  access.start(() => {
    if (!access.canManage()) return;
    directory.loadDepartments();
    directory.loadPeople();
  });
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
