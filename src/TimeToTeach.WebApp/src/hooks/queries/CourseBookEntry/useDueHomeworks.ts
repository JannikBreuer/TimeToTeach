import { QueryFunction, useQuery } from '@tanstack/react-query';
import { Dayjs } from 'dayjs';

import * as homeworkApi from '../../../services/homeworkService';
import { DueHomework } from '../../../types/my/homework/dueHomework';

type DueHomeworksQueryKey = [
  key: string,
  deps: { courseId: string; date: Dayjs; hour: number },
];

const fetchDueHomeworks: QueryFunction<
  DueHomework[],
  DueHomeworksQueryKey
> = async ({ queryKey }) => {
  const [, { hour, courseId, date }] = queryKey;

  const { data } = await homeworkApi.getDueHomeworks(courseId, date, hour);

  return data;
};

export const useDueHomeworks = (
  courseId: string,
  date: Dayjs,
  hour: number,
  enabled: boolean,
) => {
  return useQuery(
    ['dueHomeworks', { courseId, hour, date }],
    fetchDueHomeworks,
    {
      // disable caching
      cacheTime: 0,
      enabled,
    },
  );
};
