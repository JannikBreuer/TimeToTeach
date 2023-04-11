import { Student } from './student';

export type StudentWithClassNames = Student & {
  classes: string[];
};
