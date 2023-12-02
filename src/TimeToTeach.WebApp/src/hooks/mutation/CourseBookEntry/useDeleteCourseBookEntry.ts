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

export const useDeleteCourseBookEntry = () => {
  const queryClient = useQueryClient();

  return useMutation<unknown, string, DeleteCourseBookEntryProps>({
    mutationFn: deleteCourseBookEntry,
    onSuccess: (_, request) => {
      queryClient.setQueryData<CourseBookEntryInfo[]>(
        ['courseBookEntries', { courseId: request.courseId }],
        (oldData) => {
          if (!oldData) {
            return;
          }

          return oldData.filter((x) => x.id != request.courseBookEntryId);
        },
      );

      queryClient.invalidateQueries({
        queryKey: [
          'courseBookEntry',
          {
            courseId: request.courseId,
            courseBookEntryId: request.courseBookEntryId,
          },
        ],
      });
    },
  });
};
