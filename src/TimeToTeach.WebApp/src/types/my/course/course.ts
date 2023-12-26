import { ClassGeneralInfo } from '../class/classGeneralInfo';
import { Subject } from '../subject/subject';

export type Course = {
  id: string;
  createdAt: string;
  class: ClassGeneralInfo;
  subject: Subject;
};
