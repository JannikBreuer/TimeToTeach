import { StudentWithClassNames } from '../student/studentWithClassNames';

import { ClassDetail } from './class';

export type ClassWithStudents = ClassDetail & {
  students: StudentWithClassNames[];
};
