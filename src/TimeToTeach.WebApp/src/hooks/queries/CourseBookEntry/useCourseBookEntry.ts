import { QueryFunction, useQuery } from '@tanstack/react-query';

import * as courseBookEntryApi from '../../../services/courseBookEntryService';
import { CourseBookEntry } from '../../../types/my/courseBook/courseBookEntry';

type CourseBookEntryQueryKey = [
  key: string,
  deps: { courseBookEntryId: string; courseId: string },
];

const fetchCourseBookEntry: QueryFunction<
  CourseBookEntry,
  CourseBookEntryQueryKey
> = async ({ queryKey }) => {
  const [, { courseBookEntryId, courseId }] = queryKey;

  const { data } = await courseBookEntryApi.getCourseBookEntryBy(
    courseId,
    courseBookEntryId,
  );

  return data;
};

export const useCourseBookEntry = (
  courseId: string,
  courseBookEntryId: string | null,
) => {
  return useQuery(
    ['courseBookEntry', { courseId, courseBookEntryId }],
    fetchCourseBookEntry,
    {
      enabled: courseBookEntryId !== null,
    },
  );
};
