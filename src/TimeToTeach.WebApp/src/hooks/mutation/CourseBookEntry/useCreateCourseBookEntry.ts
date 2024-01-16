import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Dayjs } from 'dayjs';

import * as courseBookEntryApi from '../../../services/courseBookEntryService';
import { CourseBookEntry } from '../../../types/my/courseBook/courseBookEntry';
import { CourseBookEntryInfo } from '../../../types/my/courseBook/courseBookEntryInfo';
import { PlannedHomework } from '../../../types/my/homework/plannedHomework';
import { DueHomework } from '../../../types/my/homework/dueHomework';
import { StudentAttendance } from '../../../types/my/student/studentAttendance';

export type CreateCourseBookEntryProps = {
  courseId: string;
  date: Dayjs;
  hour: number;
  notes: string | undefined;
  title: string;
  plannedHomeworks: PlannedHomework[];
  dueHomeworks: DueHomework[];
  studentAttendances: StudentAttendance[];
  newPlannedHomeworks: PlannedHomework[];
};

const createCourseBookEntry = async (props: CreateCourseBookEntryProps) => {
  return (await courseBookEntryApi.createCourseBookEntry(props)).data;
};

type UseCreateCourseBookEntryProps = {
  onSuccessCallback?: () => void;
};

export const useCreateCourseBookEntry = (
  props?: UseCreateCourseBookEntryProps,
) => {
  const queryClient = useQueryClient();

  return useMutation<CourseBookEntry, string, CreateCourseBookEntryProps>({
    mutationFn: createCourseBookEntry,
    onSuccess: (newCourseBookEntry, request) => {
      if (props?.onSuccessCallback) {
        props.onSuccessCallback();
      }

      queryClient.invalidateQueries([
        'studentHomeworkStatistic',
        {
          courseId: request.courseId,
        },
      ]);

      queryClient.invalidateQueries([
        'studentAttendanceStatistic',
        {
          courseId: request.courseId,
        },
      ]);

      queryClient.setQueryData<CourseBookEntryInfo[]>(
        ['courseBookEntries', { courseId: request.courseId }],
        (oldData) => {
          if (!oldData) {
            return;
          }

          return [
            ...oldData,
            {
              title: newCourseBookEntry.title,
              notes: newCourseBookEntry.notes,
              id: newCourseBookEntry.id,
              date: newCourseBookEntry.date,
              hour: newCourseBookEntry.hour,
            },
          ];
        },
      );

      queryClient.setQueryData<CourseBookEntry>(
        [
          'courseBookEntry',
          {
            courseId: request.courseId,
            courseBookEntryId: newCourseBookEntry.id,
          },
        ],
        () => {
          return newCourseBookEntry;
        },
      );
    },
  });
};
