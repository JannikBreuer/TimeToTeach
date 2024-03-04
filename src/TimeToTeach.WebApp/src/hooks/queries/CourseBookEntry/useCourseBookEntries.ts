import { QueryFunction, useQuery } from '@tanstack/react-query';

import * as courseBookEntryApi from '../../../services/courseBookEntryService';
import { CourseBookEntryInfo } from '../../../types/my/courseBook/courseBookEntryInfo';

type CourseBookEntryQueryKey = [key: string, deps: { courseId: string }];

const fetchCourseBookEntries: QueryFunction<
  CourseBookEntryInfo[],
  CourseBookEntryQueryKey
> = async ({ queryKey }) => {
  const [, { courseId }] = queryKey;

  const { data } = await courseBookEntryApi.getAllCourseBookEntries(courseId);

  return data;
};

export const useCourseBookEntries = (courseId: string) => {
  return useQuery({
    queryKey: ['courseBookEntries', { courseId }],
    queryFn: fetchCourseBookEntries,
  });
};
