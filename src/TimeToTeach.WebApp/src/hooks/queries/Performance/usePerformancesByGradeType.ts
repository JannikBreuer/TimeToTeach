import { QueryFunction, useQuery } from '@tanstack/react-query';

import * as performanceService from '../../../services/performanceService';
import { GradeType } from '../../../types/my/grade/gradeType';
import { Performance } from '../../../types/my/grade/performance';

export type UsePerformancesProps = {
  courseId: string;
  type: GradeType;
};

type GetPerformancesKey = [
  key: string,
  deps: {
    courseId: string;
    type: GradeType;
  },
];

const fetchPerformances: QueryFunction<
  Performance[],
  GetPerformancesKey
> = async ({ queryKey }) => {
  const [, { courseId, type }] = queryKey;

  const { data } = await performanceService.getPerformancesByGradeType(
    courseId,
    type,
  );

  return data;
};

export const usePerformancesByGradeType = (props: UsePerformancesProps) => {
  return useQuery(
    [
      'performancesByGradeType',
      {
        courseId: props.courseId,
        type: props.type,
      },
    ],
    fetchPerformances,
  );
};
