export interface Department {
  departmentId: number;
  name: string;
  parentDepartmentId: number | null;
  parentName: string | null;
  headEmployeeNumber: string | null;
  headName: string | null;
  employeeCount: number;
}

export interface PersonOption {
  employeeNumber: string;
  displayName: string;
  status: 'active' | 'inactive';
  departmentId: number | null;
}

export interface EmployeeAccount {
  employeeNumber: string;
  displayName: string;
  department: string;
  departmentId: number | null;
  firstName: string | null;
  lastName: string | null;
  email: string | null;
  jobTitle: string | null;
  hiredOn: string | null;
  bornOn: string | null;
  employmentType: string | null;
  managerEmployeeNumber: string | null;
  managerName: string | null;
  role: 'admin' | 'manager' | 'employee';
  status: 'active' | 'inactive';
  identitySyncStatus?: 'pending' | 'synced' | 'failed' | 'unlinked' | 'disabled';
  identitySyncError?: string | null;
  managed: boolean;
  editable: boolean;
  self: boolean;
}

export interface AccountPage {
  accounts: EmployeeAccount[];
  hasMore: boolean;
  pageSize: number;
  total: number;
}

export interface DutyRecord {
  id: number;
  employeeNumber: string;
  displayName: string;
  workDate: string | null;
  clockIn: string | null;
  clockOut: string | null;
  note: string | null;
  leaveType: string | null;
  startsOn: string | null;
  endsOn: string | null;
  startsAt: string | null;
  endsAt: string | null;
  reason: string | null;
  place: string | null;
}

export interface DutySnippet {
  employeeNumber: string;
  workDate: string | null;
  clockIn: string | null;
  clockOut: string | null;
  note: string | null;
  leaveType: string | null;
  startsOn: string | null;
  endsOn: string | null;
  startsAt: string | null;
  endsAt: string | null;
  reason: string | null;
  place: string | null;
}

export interface RecentLine {
  kind: string;
  when: string;
  detail: string;
}

export interface DepartmentPayload {
  name: string;
  parentDepartmentId: number | null;
  headEmployeeNumber: string | null;
}

export interface EmployeeProfilePayload {
  displayName: string;
  firstName: null;
  lastName: null;
  departmentId: number;
  jobTitle: string;
  hiredOn: string;
  bornOn: string;
  employmentType: string;
  email: string;
  managerEmployeeNumber: string | null;
}
