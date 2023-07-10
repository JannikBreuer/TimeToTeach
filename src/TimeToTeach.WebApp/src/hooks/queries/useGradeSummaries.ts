import { QueryFunction, useQuery } from '@tanstack/react-query';
import { Dayjs } from 'dayjs';

import * as courseGradeEntryService from '../../services/courseGradeEntryService';
import { GradeSummary } from '../../types/my/gradeSummary';

export type UseGradeSummariesProps = {
  subjectId: string;
  classId: string;
  from: Dayjs;
  to: Dayjs;
};

type GradeSummariesKey = [
  key: string,
  deps: {
    subjectId: string;
    classId: string;
    from: string;
    to: string;
  },
];

const fetchGradeSummaries: QueryFunction<
  GradeSummary[],
  GradeSummariesKey
> = async ({ queryKey }) => {
  const [, { subjectId, classId, from, to }] = queryKey;

  const { data } = await courseGradeEntryService.getGradeSummaries({
    subjectId,
    classId,
    from,
    to,
  });

  return data;
};

export const useGradeSummaries = (props: UseGradeSummariesProps) => {
  return useQuery(
    [
      'gradeSummaries',
      {
        subjectId: props.subjectId,
        classId: props.classId,
        from: props.from.formatDateOnly(),
        to: props.to.formatDateOnly(),
      },
    ],
    fetchGradeSummaries,
  );
};
