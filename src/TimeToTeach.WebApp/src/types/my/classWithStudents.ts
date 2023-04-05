import { ClassDetail } from './class';
import { StudentWithClassNames } from './student';

export type ClassWithStudents = ClassDetail & {
  students: StudentWithClassNames;
};
