import { CreateGradeProps } from '../hooks/mutation/Grade/useCreateOrUpdateGrade';
import { httpClient } from '../httpClient';
import { Grade } from '../types/my/grade';

const gradeBaseUrl = '/grades';

export function createOrUpdateGrade(
  createOrUpdateGradeRequest: CreateGradeProps,
) {
  return httpClient.put(gradeBaseUrl, { ...createOrUpdateGradeRequest });
}

export function deleteGrade(gradeId: string) {
  return httpClient.delete(`${gradeBaseUrl}/${gradeId}`);
}
