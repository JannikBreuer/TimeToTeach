import { QueryFunction, useQuery } from '@tanstack/react-query';

import * as performanceService from '../../../services/performanceService';
import { GradeType } from '../../../types/my/grade/gradeType';
import { Performance } from '../../../types/my/grade/performance';

export type UsePerformancesByGradeTypeAndStudentProps = {
  courseId: string;
  type: GradeType;
  studentId: string;
};

type GetPerformancesKey = [
  key: string,
  deps: {
    courseId: string;
    type: GradeType;
    studentId: string;
  },
];

const fetchPerformances: QueryFunction<
  Performance[],
  GetPerformancesKey
> = async ({ queryKey }) => {
  const [, { courseId, type, studentId }] = queryKey;

  const { data } =
    await performanceService.getPerformancesByGradeTypeAndStudent(
      courseId,
      studentId,
      type,
    );

  return data;
};

export const UsePerformancesByGradeTypeAndStudent = (
  props: UsePerformancesByGradeTypeAndStudentProps,
) => {
  return useQuery(
    [
      'performancesByGradeTypeAndStudent',
      {
        courseId: props.courseId,
        type: props.type,
        studentId: props.studentId,
      },
    ],
    fetchPerformances,
  );
};
