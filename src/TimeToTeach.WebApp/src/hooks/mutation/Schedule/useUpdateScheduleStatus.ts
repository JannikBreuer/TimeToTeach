import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as scheduleApi from '../../../services/scheduleService';
import { CourseSchedule } from '../../../types/my/schedule/courseSchedule';

export type UpdateScheduleStatusProps = {
  courseId: string;
  newStatus: boolean;
  scheduleId: string;
};

const updateScheduleStatus = async (props: UpdateScheduleStatusProps) => {
  return (
    await scheduleApi.updateScheduleStatus(
      props.scheduleId,
      props.courseId,
      props.newStatus,
    )
  ).data;
};

export const useUpdateScheduleStatus = () => {
  const queryClient = useQueryClient();

  return useMutation<CourseSchedule, string, UpdateScheduleStatusProps>({
    mutationFn: updateScheduleStatus,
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

          return { ...oldData, isActive: updatedSchedule.isActive };
        },
      );

      queryClient.setQueryData<CourseSchedule>(
        [
          'schedule',
          {
            courseId: request.courseId,
            multiWeekSchedule: !updatedSchedule.isMultiWeek,
          },
        ],
        (oldData) => {
          if (!oldData) {
            return updatedSchedule;
          }

          return { ...oldData, isActive: !updatedSchedule.isActive };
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

          return { ...oldData, isActive: updatedSchedule.isActive };
        },
      );
    },
  });
};
