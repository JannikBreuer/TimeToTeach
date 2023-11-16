import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as scheduleApi from '../../../services/scheduleService';
import { CourseSchedule } from '../../../types/my/schedule/courseSchedule';
import { CourseScheduleDayEntry } from '../../../types/my/schedule/courseScheduleDayEntry';

export type CreateScheduleDayEntryProps = {
  courseId: string;
  hours: number[];
  dayOfWeek: string;
  cycle: number | null;
  scheduleId: string;
};

const createScheduleEntry = async (props: CreateScheduleDayEntryProps) => {
  return (await scheduleApi.createScheduleDayEntry(props)).data;
};

export const useCreateScheduleEntry = () => {
  const queryClient = useQueryClient();

  return useMutation<
    CourseScheduleDayEntry,
    string,
    CreateScheduleDayEntryProps
  >({
    mutationFn: createScheduleEntry,
    onSuccess: (newScheduleEntry, request) => {
      queryClient.setQueryData<CourseSchedule>(
        [
          'schedule',
          {
            courseId: request.courseId,
            multiWeekSchedule: newScheduleEntry.cycle !== null,
          },
        ],
        (oldData) => {
          if (!oldData) {
            return;
          }

          return {
            ...oldData,
            scheduleEntries: [...oldData.scheduleEntries, newScheduleEntry],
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
            scheduleEntries: [...oldData.scheduleEntries, newScheduleEntry],
          };
        },
      );
    },
  });
};
