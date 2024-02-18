import { Dayjs } from 'dayjs';

import { NewPlannedHomework } from '../homework/newPlannedHomework';
import { DueHomework } from '../homework/dueHomework';
import { StudentAttendance } from '../student/studentAttendance';
import { UpdatedPlannedHomework } from '../homework/updatedPlannedHomework';

export type UpdatedCourseBookEntry = {
  id: string;
  hour: number;
  date: Dayjs;
  title: string;
  notes: string | undefined;
  // Homeworks, which were created in this schedule
  plannedHomeworks: UpdatedPlannedHomework[];
  newPlannedHomeworks: NewPlannedHomework[];
  // Homeworks, which should be done in this course book entry
  dueHomeworks: DueHomework[];
  studentAttendances: StudentAttendance[];
};
