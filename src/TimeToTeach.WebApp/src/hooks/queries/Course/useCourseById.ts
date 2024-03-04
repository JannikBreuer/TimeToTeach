import { QueryFunction, useQuery } from '@tanstack/react-query';

import * as courseApi from '../../../services/courseService';
import { Course } from '../../../types/my/course/course';

type UseCourseById = {
  courseId: string;
};

type CourseKey = [
  key: string,
  deps: {
    courseId: string;
  },
];

const fetchCourse: QueryFunction<Course, CourseKey> = async ({ queryKey }) => {
  const [, { courseId }] = queryKey;

  const { data } = await courseApi.getCourseById(courseId);

  return data;
};

export const useCourseById = (props: UseCourseById) => {
  return useQuery({
    queryKey: ['courseById', { courseId: props.courseId }],
    queryFn: fetchCourse,
  });
};
