import { CreateOrUpdateStudent } from '../../../types/my/student/createOrUpdateStudent';

export type ImportStudent = CreateOrUpdateStudent & {
  hasError: boolean;
};
