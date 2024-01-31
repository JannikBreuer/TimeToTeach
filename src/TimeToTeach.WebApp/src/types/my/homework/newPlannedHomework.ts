import { PlannedHomework } from './plannedHomework';

export type NewPlannedHomework = PlannedHomework & {
  uploadedFiles: File[];
};
