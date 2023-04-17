import { CreateGrade } from '../hooks/mutation/Grade/useCreateGrade';
import { CreateGrades } from '../hooks/mutation/Grade/useCreateGrades';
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

// FYI: This method is currently untestet
export function createGrades(createGradesRequest: CreateGrades) {
  return httpClient.post<Grade[]>(`${gradeBaseUrl}/batch`, {
    ...createGradesRequest,
  });
}

export function createGrade(createGradeRequest: CreateGrade) {
  return httpClient.post(gradeBaseUrl, { ...createGradeRequest });
}
