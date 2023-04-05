import { CreateGrades } from '../hooks/mutation/useCreateGrades';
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

export function createGrades(createGradesRequest: CreateGrades) {
  return httpClient.post<Grade[]>(gradeBaseUrl, {
    createGradesRequest,
  });
}
