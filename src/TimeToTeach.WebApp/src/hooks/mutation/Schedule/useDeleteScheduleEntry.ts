import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as scheduleApi from '../../../services/scheduleService';
import { CourseSchedule } from '../../../types/my/schedule/courseSchedule';
import { DayOfWeek } from '../../../types/global/DayOfWeek';

export type DeleteScheduleEntryProps = {
  courseId: string;
  cycle: number | null;
  dayOfWeek: DayOfWeek;
  scheduleId: string;
  multiWeekSchedule: boolean;
};

const deleteScheduleEntry = async (props: DeleteScheduleEntryProps) => {
  return (await scheduleApi.deleteScheduleEntry(props)).data;
};

export const useDeleteScheduleEntry = () => {
  const queryClient = useQueryClient();

  return useMutation<unknown, unknown, DeleteScheduleEntryProps>({
    mutationFn: deleteScheduleEntry,
    onSuccess: (_, request) => {
      queryClient.setQueryData<CourseSchedule>(
        [
          'schedule',
          {
            courseId: request.courseId,
            multiWeekSchedule: request.multiWeekSchedule,
          },
        ],
        (oldData) => {
          if (!oldData) {
            return;
          }

          return {
            ...oldData,
            scheduleEntries: oldData.scheduleEntries.filter(
              (x) =>
                !(
                  x.cycle === request.cycle && x.dayOfWeek === request.dayOfWeek
                ),
            ),
          };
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

          return {
            ...oldData,
            scheduleEntries: oldData.scheduleEntries.filter(
              (x) =>
                !(
                  x.cycle === request.cycle && x.dayOfWeek === request.dayOfWeek
                ),
            ),
          };
        },
      );
    },
  });
};
