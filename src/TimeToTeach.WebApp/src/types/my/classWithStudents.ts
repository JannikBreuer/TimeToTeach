import { ClassDetail } from './class';
import { StudentWithClassNames } from './studentWithClassNames';

export type ClassWithStudents = ClassDetail & {
  students: StudentWithClassNames;
};
