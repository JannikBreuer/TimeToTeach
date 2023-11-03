import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as scheduleApi from '../../../services/scheduleService';
import { CourseSchedule } from '../../../types/my/courseSchedule';
import { CourseScheduleDayEntry } from '../../../types/my/courseScheduleDayEntry';
import { DayOfWeek } from '../../../types/global/DayOfWeek';

export type CreateScheduleDayEntryProps = {
  courseId: string;
  hours: number[];
  dayOfWeek: DayOfWeek;
  cycle: number | null;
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
        ['schedule', { courseId: request.courseId }],
        (oldData) => {
          if (!oldData) {
            return;
          }

          oldData.scheduleEntries = [
            ...oldData.scheduleEntries,
            newScheduleEntry,
          ];

          return oldData;
        },
      );
    },
  });
};
