import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as courseApi from '../../../services/courseService';
import { Course } from '../../../types/my/course/course';

export type CreateCoursesForOneSubjectProps = {
  classIds: string[];
  subjectId: string;
};

type useCreateCoursesForOneSubjectProps = {
  onSuccessCallback?: () => void;
};

const createCourses = async (props: CreateCoursesForOneSubjectProps) => {
  return (
    await courseApi.createCoursesForOneSubject(props.subjectId, props.classIds)
  ).data;
};

export const useCreateCoursesForOneSubject = (
  props?: useCreateCoursesForOneSubjectProps,
) => {
  const queryClient = useQueryClient();

  return useMutation<Course[], string, CreateCoursesForOneSubjectProps>({
    mutationFn: createCourses,
    onSuccess: (newCourse) => {
      if (props?.onSuccessCallback) {
        props.onSuccessCallback();
      }

      queryClient.setQueryData<Course[]>(['courses'], (oldData) => {
        if (!oldData) {
          return;
        }

        return [...oldData, ...newCourse];
      });
    },
  });
};
