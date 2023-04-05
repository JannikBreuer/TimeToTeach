import { Student } from './studentWithClassNames';

export type StudentWithClassNames = Student & {
  classes: string[];
};
