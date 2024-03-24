import { HomeworkFile } from './homeworkFile';
import { PlannedHomeworkEditOrCreate } from './plannedHomeworkEditOrCreateBase';

export type UpdatedPlannedHomework = PlannedHomeworkEditOrCreate & {
  files: HomeworkFile[];
};
