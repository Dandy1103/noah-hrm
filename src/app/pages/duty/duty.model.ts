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
