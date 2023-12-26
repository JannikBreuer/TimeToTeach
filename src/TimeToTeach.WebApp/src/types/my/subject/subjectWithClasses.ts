import { ClassDetail } from '../class/class';

import { Subject } from './subject';

export type SubjectWithClasses = Subject & {
  classes: ClassDetail[];
};
