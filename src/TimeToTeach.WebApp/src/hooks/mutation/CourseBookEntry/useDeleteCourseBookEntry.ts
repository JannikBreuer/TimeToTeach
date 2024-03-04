import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as courseBookEntryApi from '../../../services/courseBookEntryService';
import { CourseBookEntryInfo } from '../../../types/my/courseBook/courseBookEntryInfo';

export type DeleteCourseBookEntryProps = {
  courseId: string;
  courseBookEntryId: string;
};

const deleteCourseBookEntry = async (props: DeleteCourseBookEntryProps) => {
  return (
    await courseBookEntryApi.deleteCourseBookEntry(
      props.courseId,
      props.courseBookEntryId,
    )
  ).data;
};

type UseDeleteCourseBookEntryProps = {
  onSuccessCallback?: () => void;
};

export const useDeleteCourseBookEntry = (
  props?: UseDeleteCourseBookEntryProps,
) => {
  const queryClient = useQueryClient();

  return useMutation<unknown, string, DeleteCourseBookEntryProps>({
    mutationFn: deleteCourseBookEntry,
    onSuccess: (_, request) => {
      if (props?.onSuccessCallback) {
        props.onSuccessCallback();
      }

      queryClient.setQueryData<CourseBookEntryInfo[]>(
        ['courseBookEntries', { courseId: request.courseId }],
        (oldData) => {
          if (!oldData) {
            return;
          }

          return oldData.filter((x) => x.id != request.courseBookEntryId);
        },
      );

      queryClient.removeQueries({
        queryKey: [
          'courseBookEntry',
          {
            courseId: request.courseId,
            courseBookEntryId: request.courseBookEntryId,
          },
        ],
      });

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
