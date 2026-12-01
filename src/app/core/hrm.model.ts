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
