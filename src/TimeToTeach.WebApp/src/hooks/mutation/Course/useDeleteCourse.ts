import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as courseApi from '../../../services/courseService';
import { Course } from '../../../types/my/course/course';

export type DeleteCourseProps = {
  courseId: string;
};

type UseDeleteCourseProps = {
  onSuccessCallback?: () => void;
};

const deleteCourse = async (props: DeleteCourseProps) => {
  return (await courseApi.deleteCourse(props.courseId)).data;
};

export const useDeleteCourse = (props?: UseDeleteCourseProps) => {
  const queryClient = useQueryClient();

  return useMutation<Course, string, DeleteCourseProps>({
    mutationFn: deleteCourse,
    onSuccess: (_, request) => {
      if (props?.onSuccessCallback) {
        props.onSuccessCallback();
      }

      queryClient.setQueryData<Course[]>(['courses'], (oldData) => {
        if (!oldData) {
          return;
        }

        return oldData.filter((x) => x.class.id != request.courseId);
      });

      // Todo: Just invalidate the one query and not all queries with that key
      queryClient.invalidateQueries({
        queryKey: ['courseByClassAndSubject'],
      });

      queryClient.invalidateQueries({
        queryKey: ['courseById', { courseId: request.courseId }],
      });

      queryClient.setQueryData<Course[]>(['courses'], (oldData) => {
        if (!oldData) {
          return;
        }

        return oldData.filter((x) => x.id !== request.courseId);
      });
    },
  });
};
