import { QueryFunction, useQuery } from '@tanstack/react-query';

import * as scheduleApi from '../../../services/scheduleService';
import { CourseSchedule } from '../../../types/my/schedule/schedule';

type ScheduleKey = [
  key: string,
  deps: { courseId: string; multiWeekSchedule: boolean },
];

const fetchSchedule: QueryFunction<CourseSchedule, ScheduleKey> = async ({
  queryKey,
}) => {
  const [, { courseId, multiWeekSchedule }] = queryKey;

  const { data } = await scheduleApi.getSchedule(courseId, multiWeekSchedule);

  return data;
};

export const useSchedule = (courseId: string, multiWeekSchedule: boolean) => {
  return useQuery({
    queryKey: ['schedule', { courseId, multiWeekSchedule }],
    queryFn: fetchSchedule,
  });
};
