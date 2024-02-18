import { HomeworkFile } from './homeworkFile';
import { PlannedHomeworkEditOrCreateBase } from './plannedHomeworkEditOrCreateBase';

export type UpdatedPlannedHomework = PlannedHomeworkEditOrCreateBase & {
  files: HomeworkFile[];
};
