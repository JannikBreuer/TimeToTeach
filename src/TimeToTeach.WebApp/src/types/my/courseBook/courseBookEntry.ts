import { Dayjs } from 'dayjs';

import { PlannedHomework } from '../homework/plannedHomework';
import { DueHomework } from '../homework/dueHomework';
import { StudentAttendance } from '../student/studentAttendance';

export type CourseBookEntry = {
  id: string;
  hour: number;
  date: Dayjs;
  title: string;
  notes: string | undefined;
  // Homeworks, which were created in this schedule
  plannedHomeworks: PlannedHomework[];
  newPlannedHomeworks: PlannedHomework[];
  // Homeworks, which should be done in this course book entry
  dueHomeworks: DueHomework[];
  studentAttendances: StudentAttendance[];
};
