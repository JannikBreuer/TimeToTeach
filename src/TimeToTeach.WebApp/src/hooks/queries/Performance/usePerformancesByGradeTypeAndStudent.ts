import { QueryFunction, useQuery } from '@tanstack/react-query';
import { Dayjs } from 'dayjs';

import * as performanceService from '../../../services/performanceService';
import { GradeType } from '../../../types/my/grade/gradeType';
import { Performance } from '../../../types/my/grade/performance';

export type UsePerformancesByGradeTypeAndStudentProps = {
  courseId: string;
  type: GradeType;
  studentId: string;
  from: Dayjs;
  to: Dayjs;
};

type GetPerformancesKey = [
  key: string,
  deps: {
    courseId: string;
    type: GradeType;
    studentId: string;
    from: string;
    to: string;
  },
];

const fetchPerformances: QueryFunction<
  Performance[],
  GetPerformancesKey
> = async ({ queryKey }) => {
  const [, { courseId, type, studentId, from, to }] = queryKey;

  const { data } =
    await performanceService.getPerformancesByGradeTypeAndStudent(
      courseId,
      studentId,
      type,
      from,
      to,
    );

  return data;
};

export const UsePerformancesByGradeTypeAndStudent = (
  props: UsePerformancesByGradeTypeAndStudentProps,
) => {
  return useQuery({
    queryKey: [
      'performancesByGradeTypeAndStudent',
      {
        courseId: props.courseId,
        type: props.type,
        studentId: props.studentId,
        from: props.from.formatDateOnly(),
        to: props.to.formatDateOnly(),
      },
    ],
    queryFn: fetchPerformances,
  });
};
