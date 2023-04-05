import { QueryFunction, useQuery } from '@tanstack/react-query';

import * as gradeApi from '../../services/gradeService';
import { GradeType } from '../../types/my/gradeType';
import { Grade } from '../../types/my/grade';

export type GradesByClassSubjectAndType = {
  subjectId: string;
  classId: string;
  type: GradeType;
};

type GradesKey = [key: string, deps: GradesByClassSubjectAndType];

const fetchGrades: QueryFunction<Grade[], GradesKey> = async ({ queryKey }) => {
  const [, request] = queryKey;

  const { data } = await gradeApi.getGradesBySubjectClassAndType(request);

  return data;
};

export const useGradesByClassSubjectAndType = (
  request: GradesByClassSubjectAndType,
) => {
  return useQuery(['GradesByClassSubjectAndType', request], fetchGrades);
};
