import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as courseBookEntryApi from '../../../services/courseBookEntryService';
import { CourseBookEntry } from '../../../types/my/courseBook/courseBookEntry';
import { CourseBookEntryInfo } from '../../../types/my/courseBook/courseBookEntryInfo';
import { DueHomework } from '../../../types/my/homework/dueHomework';
import { StudentAttendance } from '../../../types/my/student/studentAttendance';
import { NewPlannedHomework } from '../../../types/my/homework/newPlannedHomework';
import { UpdatedPlannedHomework } from '../../../types/my/homework/updatedPlannedHomework';

export type UpdateCourseBookEntryProps = {
  courseBookEntryId: string;
  courseId: string;
  title: string;
  notes: string | undefined;
  plannedHomeworks: UpdatedPlannedHomework[];
  dueHomeworks: DueHomework[];
  studentAttendances: StudentAttendance[];
  newPlannedHomeworks: NewPlannedHomework[];
};

const updateCourseBookEntry = async (props: UpdateCourseBookEntryProps) => {
  return (await courseBookEntryApi.updateCourseBookEntry(props)).data;
};

type UseUpdateCourseBookEntryProps = {
  onSuccessCallback?: () => void;
};

export const useUpdateCourseBookEntry = (
  props?: UseUpdateCourseBookEntryProps,
) => {
  const queryClient = useQueryClient();

  return useMutation<CourseBookEntry, string, UpdateCourseBookEntryProps>({
    mutationFn: updateCourseBookEntry,
    onSuccess: (updatedCourseBookEntry, request) => {
      if (props?.onSuccessCallback) {
        props.onSuccessCallback();
      }

      queryClient.setQueryData<CourseBookEntryInfo[]>(
        ['courseBookEntries', { courseId: request.courseId }],
        (oldData) => {
          if (!oldData) {
            return;
          }

          return [
            ...oldData.filter((x) => x.id !== request.courseBookEntryId),
            {
              title: updatedCourseBookEntry.title,
              notes: updatedCourseBookEntry.notes,
              id: updatedCourseBookEntry.id,
              date: updatedCourseBookEntry.date,
              hour: updatedCourseBookEntry.hour,
            },
          ];
        },
      );

      queryClient.setQueryData<CourseBookEntry>(
        [
          'courseBookEntry',
          {
            courseId: request.courseId,
            courseBookEntryId: updatedCourseBookEntry.id,
          },
        ],
        () => {
          return updatedCourseBookEntry;
        },
      );

      queryClient.invalidateQueries({
        queryKey: [
          'studentHomeworkStatistic',
          {
            courseId: request.courseId,
          },
        ],
      });

      queryClient.invalidateQueries({
        queryKey: [
          'studentAttendanceStatistic',
          {
            courseId: request.courseId,
          },
        ],
      });
    },
  });
};
