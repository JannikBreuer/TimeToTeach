import { QueryFunction, useQuery } from '@tanstack/react-query';
import { Dayjs } from 'dayjs';

import * as performanceService from '../../../services/performanceService';
import { GradeSummary } from '../../../types/my/grade/gradeSummary';

export type UseGradeSummariesProps = {
  courseId: string;
  from: Dayjs;
  to: Dayjs;
  studentId: string;
};

type GradeSummaryKey = [
  key: string,
  deps: {
    courseId: string;
    studentId: string;
    from: string;
    to: string;
  },
];

const fetchGradeSummary: QueryFunction<GradeSummary, GradeSummaryKey> = async ({
  queryKey,
}) => {
  const [, { courseId, from, to, studentId }] = queryKey;

  const { data } = await performanceService.getGradeSummary({
    courseId,
    from,
    to,
    studentId,
  });

  return data;
};

export const useGradeSummary = (props: UseGradeSummariesProps) => {
  return useQuery({
    queryKey: [
      'gradeSummary',
      {
        courseId: props.courseId,
        studentId: props.studentId,
        from: props.from.formatDateOnly(),
        to: props.to.formatDateOnly(),
      },
    ],
    queryFn: fetchGradeSummary,
  });
};
