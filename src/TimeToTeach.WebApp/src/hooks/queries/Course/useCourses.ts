import { QueryFunction, useQuery } from '@tanstack/react-query';

import * as courseApi from '../../../services/courseService';
import { Course } from '../../../types/my/course/course';

const fetchCourses: QueryFunction<Course[]> = async () => {
  const { data } = await courseApi.getCourses();

  return data;
};

export const useCourses = () => {
  return useQuery({ queryKey: ['courses'], queryFn: fetchCourses });
};
