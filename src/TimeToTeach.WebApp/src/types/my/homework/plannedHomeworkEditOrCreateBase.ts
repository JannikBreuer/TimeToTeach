import { PlannedHomeworkBase } from './plannedHomeworkBase';

export type PlannedHomeworkEditOrCreateBase = PlannedHomeworkBase & {
  newFiles: File[];
};
