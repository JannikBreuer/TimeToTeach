import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as scheduleApi from '../../../services/scheduleService';
import { CourseSchedule } from '../../../types/my/courseSchedule';

export type CreateScheduleProps = {
  courseId: string;
  startDate: string;
};

const createSchedule = async (props: CreateScheduleProps) => {
  return (await scheduleApi.createSchedule(props)).data;
};

export const useCreateSchedule = () => {
  const queryClient = useQueryClient();

  return useMutation<CourseSchedule, string, CreateScheduleProps>({
    mutationFn: createSchedule,
    onSuccess: (newSchedule, request) => {
      queryClient.setQueryData<CourseSchedule>(
        ['schedule', { courseId: request.courseId }],
        () => {
          return newSchedule;
        },
      );
    },
  });
};
