import { StudentAttendanceStatus } from './studentAttendanceStatus';

export type StudentAttendance = {
  studentId: string;
  status: StudentAttendanceStatus;
};
