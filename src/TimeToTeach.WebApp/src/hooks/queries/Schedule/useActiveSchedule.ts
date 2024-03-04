import { QueryFunction, useQuery } from '@tanstack/react-query';

import * as scheduleApi from '../../../services/scheduleService';
import { CourseSchedule } from '../../../types/my/schedule/schedule';

type ScheduleKey = [key: string, deps: { courseId: string }];

const fetchActiveSchedule: QueryFunction<CourseSchedule, ScheduleKey> = async ({
  queryKey,
}) => {
  const [, { courseId }] = queryKey;

  const { data } = await scheduleApi.getActiveSchedule(courseId);

  return data;
};

export const useActiveSchedule = (courseId: string) => {
  return useQuery({
    queryKey: ['activeSchedule', { courseId }],
    queryFn: fetchActiveSchedule,
  });
};
