import { CreateGradeProps } from '../hooks/mutation/Grade/useCreateOrUpdateGrade';
import { CreateGradesProps } from '../hooks/mutation/Grade/useCreateGrades';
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
export function createGrades(createGradesRequest: CreateGradesProps) {
  return httpClient.post<Grade[]>(`${gradeBaseUrl}/batch`, {
    ...createGradesRequest,
  });
}

export function createOrUpdateGrade(createGradeRequest: CreateGradeProps) {
  return httpClient.put(gradeBaseUrl, { ...createGradeRequest });
}

export function deleteGrade(gradeId: string) {
  return httpClient.delete(`${gradeBaseUrl}/${gradeId}`);
}
