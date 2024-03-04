import { QueryFunction, useQuery } from '@tanstack/react-query';
import { Dayjs } from 'dayjs';

import * as performanceService from '../../../services/performanceService';
import { GradeType } from '../../../types/my/grade/gradeType';
import { Performance } from '../../../types/my/grade/performance';

export type UsePerformancesProps = {
  courseId: string;
  type: GradeType;
  from: Dayjs;
  to: Dayjs;
};

export type GetPerformancesKey = [
  key: string,
  deps: {
    courseId: string;
    type: GradeType;
    from: string;
    to: string;
  },
];

const fetchPerformances: QueryFunction<
  Performance[],
  GetPerformancesKey
> = async ({ queryKey }) => {
  const [, { courseId, type, from, to }] = queryKey;

  const { data } = await performanceService.getPerformancesByGradeType(
    courseId,
    type,
    from,
    to,
  );

  return data;
};

export const usePerformancesByGradeType = (props: UsePerformancesProps) => {
  return useQuery({
    queryKey: [
      'performancesByGradeType',
      {
        courseId: props.courseId,
        type: props.type,
        from: props.from.formatDateOnly(),
        to: props.to.formatDateOnly(),
      },
    ],
    queryFn: fetchPerformances,
  });
};
