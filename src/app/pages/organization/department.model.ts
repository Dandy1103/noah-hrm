export interface DepartmentPayload {
  name: string;
  parentDepartmentId: number | null;
  headEmployeeNumber: string | null;
}

export interface DepartmentAccountPage {
  accounts: Array<{
    employeeNumber: string;
    displayName: string;
    departmentId: number | null;
    status: 'active' | 'inactive';
  }>;
  hasMore: boolean;
  pageSize: number;
}
