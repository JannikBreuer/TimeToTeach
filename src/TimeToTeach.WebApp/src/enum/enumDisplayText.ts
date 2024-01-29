import { HomeWorkStatus } from '../types/my/homework/homeWorkStatus';
import { StudentAttendanceStatus } from '../types/my/student/studentAttendanceStatus';

export function getStudentAttendanceStatusDisplayText(status: number | string) {
  switch (status) {
    case StudentAttendanceStatus.Present:
      return 'Present';
    case StudentAttendanceStatus.AbsentExcused:
      return 'Absent excused';
    case StudentAttendanceStatus.AbsentUnexcused:
      return 'Absent unexcused';
    default:
      throw new Error('Status is not a valid HomeworkStatus');
  }
}

export function getHomeworkStatusDisplayText(status: number | string) {
  switch (status) {
    case HomeWorkStatus.Done:
      return 'Done';
    case HomeWorkStatus.NotDone:
      return 'Not Done';
    case HomeWorkStatus.LaterDone:
      return 'Later Done';
    default:
      throw new Error('Status is not a valid HomeworkStatus');
  }
}
