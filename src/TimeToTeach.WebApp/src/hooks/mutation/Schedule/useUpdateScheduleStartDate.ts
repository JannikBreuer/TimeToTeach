import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Dayjs } from 'dayjs';

import * as scheduleApi from '../../../services/scheduleService';
import { CourseSchedule } from '../../../types/my/schedule/courseSchedule';

export type UpdateScheduleStartDateProps = {
  courseId: string;
  newStartDate: Dayjs;
  scheduleId: string;
};

const updateScheduleStartDate = async (props: UpdateScheduleStartDateProps) => {
  return (await scheduleApi.updateScheduleStartDate(props)).data;
};

export const useUpdateScheduleStartDate = () => {
  const queryClient = useQueryClient();

  return useMutation<CourseSchedule, string, UpdateScheduleStartDateProps>({
    mutationFn: updateScheduleStartDate,
    onSuccess: (updatedSchedule, request) => {
      queryClient.setQueryData<CourseSchedule>(
        [
          'schedule',
          {
            courseId: request.courseId,
            multiWeekSchedule: updatedSchedule.isMultiWeek,
          },
        ],
        (oldData) => {
          if (!oldData) {
            return updatedSchedule;
          }

          return { ...oldData, startDate: updatedSchedule.startDate };
        },
      );

      queryClient.setQueryData<CourseSchedule>(
        [
          'activeSchedule',
          {
            courseId: request.courseId,
          },
        ],
        (oldData) => {
          if (!oldData) {
            return;
          }

          return { ...oldData, startDate: updatedSchedule.startDate };
        },
      );
    },
  });
};
