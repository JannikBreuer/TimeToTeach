import { QueryFunction, useQuery } from '@tanstack/react-query';

import * as scheduleApi from '../../../services/scheduleService';
import { CourseSchedule } from '../../../types/my/courseSchedule';

type ScheduleKey = [key: string, deps: { courseId: string }];

const fetchSchedule: QueryFunction<CourseSchedule, ScheduleKey> = async ({
  queryKey,
}) => {
  const [, { courseId }] = queryKey;

  const { data } = await scheduleApi.getSchedule(courseId);

  return data;
};

export const useSchedule = (courseId: string) => {
  return useQuery(['schedule', { courseId }], fetchSchedule);
};
