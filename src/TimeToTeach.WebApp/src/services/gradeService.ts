import { CreateGradeProps } from '../hooks/mutation/Grade/useCreateOrUpdateGrade';
import { GradesByClassSubjectAndType } from '../hooks/queries/useGradesByClassSubjectAndType';
import { httpClient } from '../httpClient';
import { Grade } from '../types/my/grade';

const gradeBaseUrl = '/grades';

export function getGradesBySubjectClassAndType(
  request: GradesByClassSubjectAndType,
) {
  return httpClient.get<Grade[]>(gradeBaseUrl, {
    params: request,
  });
}

export function createOrUpdateGrade(
  createOrUpdateGradeRequest: CreateGradeProps,
) {
  return httpClient.put(gradeBaseUrl, { ...createOrUpdateGradeRequest });
}

export function deleteGrade(gradeId: string) {
  return httpClient.delete(`${gradeBaseUrl}/${gradeId}`);
}
