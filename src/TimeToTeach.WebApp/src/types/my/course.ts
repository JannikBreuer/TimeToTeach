import { ClassGeneralInfo } from './classGeneralInfo';
import { Subject } from './subject';

export type Course = {
  id: string;
  createdAt: string;
  class: ClassGeneralInfo;
  subject: Subject;
};
