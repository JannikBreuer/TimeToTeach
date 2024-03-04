import { QueryFunction, useQuery } from '@tanstack/react-query';
import { Dayjs } from 'dayjs';

import * as performanceService from '../../../services/performanceService';
import { GradeSummary } from '../../../types/my/grade/gradeSummary';

export type UseGradeSummariesProps = {
  courseId: string;
  from: Dayjs;
  to: Dayjs;
};

type GradeSummariesKey = [
  key: string,
  deps: {
    courseId: string;
    from: string;
    to: string;
  },
];

const fetchGradeSummaries: QueryFunction<
  GradeSummary[],
  GradeSummariesKey
> = async ({ queryKey }) => {
  const [, { courseId, from, to }] = queryKey;

  const { data } = await performanceService.getGradeSummaries({
    courseId,
    from,
    to,
  });

  return data;
};

export const useGradeSummaries = (props: UseGradeSummariesProps) => {
  return useQuery({
    queryKey: [
      'gradeSummaries',
      {
        courseId: props.courseId,
        from: props.from.formatDateOnly(),
        to: props.to.formatDateOnly(),
      },
    ],
    queryFn: fetchGradeSummaries,
  });
};
