import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as courseApi from '../../../services/courseService';
import { Course } from '../../../types/my/course/course';

export type CreateCourseProps = {
  classId: string;
  subjectId: string;
};

type useCreateCourseProps = {
  onSuccessCallback?: () => void;
};

const createCourse = async (props: CreateCourseProps) => {
  return (await courseApi.createCourse(props.classId, props.subjectId)).data;
};

export const useCreateCourse = (props?: useCreateCourseProps) => {
  const queryClient = useQueryClient();

  return useMutation<Course, string, CreateCourseProps>({
    mutationFn: createCourse,
    onSuccess: (newCourse) => {
      if (props?.onSuccessCallback) {
        props.onSuccessCallback();
      }

      queryClient.setQueryData<Course[]>(['courses'], (oldData) => {
        if (!oldData) {
          return;
        }

        return [...oldData, newCourse];
      });
    },
  });
};
