import { HomeworkFile } from './homeworkFile';
import { PlannedHomeworkBase } from './plannedHomeworkBase';

export type PlannedHomework = PlannedHomeworkBase & {
  files: HomeworkFile[];
};
