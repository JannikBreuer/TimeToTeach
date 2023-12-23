import { StudentHomework } from './studentHomework';

export type DueHomework = {
  homeworkId: string;
  title: string;
  studentHomeworks: StudentHomework[];
};
