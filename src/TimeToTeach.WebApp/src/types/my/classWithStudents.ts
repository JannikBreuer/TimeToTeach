import { ClassDetail } from './class';
import { Student } from './student';

export type ClassWithStudents = ClassDetail & {
  students: Student;
};
