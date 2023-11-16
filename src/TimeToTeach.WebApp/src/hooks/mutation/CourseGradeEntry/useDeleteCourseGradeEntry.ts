import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as courseGradeEntryService from '../../../services/courseGradeEntryService';
import { CourseGradeEntry } from '../../../types/my/grade/courseGradeEntry';
import { GradeType } from '../../../types/my/grade/gradeType';

export type DeleteCourseGradeEntryProps = {
  courseGradeEntryId: string;
  courseId: string;
  gradeType: GradeType;
};

const deleteStudent = async (props: DeleteCourseGradeEntryProps) => {
  return (
    await courseGradeEntryService.deleteCourseGradeEntry(
      props.courseGradeEntryId,
      props.courseId,
    )
  ).data;
};

type useDeleteCourseGradeEntryProps = {
  onSuccessCallback?: () => void;
};

export const useDeleteCourseGradeEntry = (
  props?: useDeleteCourseGradeEntryProps,
) => {
  const queryClient = useQueryClient();

  return useMutation<unknown, unknown, DeleteCourseGradeEntryProps>({
    mutationFn: deleteStudent,
    onSuccess: (_, request) => {
      if (props?.onSuccessCallback) {
        props.onSuccessCallback();
      }

      queryClient.setQueryData<CourseGradeEntry[]>(
        [
          'courseGradeEntries',
          {
            courseId: request.courseId,
            type: request.gradeType,
          },
        ],
        (oldData) => {
          if (!oldData) {
            return;
          }

          return oldData.filter((x) => x.id !== request.courseGradeEntryId);
        },
      );
    },
  });
};
