import { HomeworkFile } from './homeworkFile';
import { PlannedHomeworkBase } from './plannedHomeworkBase';

export type PlannedHomeworkEditOrCreate = PlannedHomeworkBase & {
  newFiles: File[];
  existingFiles: HomeworkFile[] | undefined;
};
