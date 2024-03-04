import { QueryFunction, useQuery } from '@tanstack/react-query';

import * as courseBookEntryApi from '../../../services/courseBookEntryService';
import { CourseBookEntry } from '../../../types/my/courseBook/courseBookEntry';

type CourseBookEntryQueryKey = [
  key: string,
  deps: { courseBookEntryId: string | undefined; courseId: string },
];

const fetchCourseBookEntry: QueryFunction<
  CourseBookEntry,
  CourseBookEntryQueryKey
> = async ({ queryKey }) => {
  const [, { courseBookEntryId, courseId }] = queryKey;

  if (!courseBookEntryId) {
    // We just have to make coruseBookEntryId nullable so that tyepscript is happy.
    // I am not sure, how we could enable conditional querying without the null type.
    throw Error('The courseBookEntryId should never be null or undefined');
  }

  const { data } = await courseBookEntryApi.getCourseBookEntryBy(
    courseId,
    courseBookEntryId,
  );

  return data;
};

export const useCourseBookEntry = (
  courseId: string,
  courseBookEntryId: string | undefined,
) => {
  return useQuery({
    queryKey: ['courseBookEntry', { courseId, courseBookEntryId }],
    queryFn: fetchCourseBookEntry,
    enabled: courseBookEntryId !== null && courseBookEntryId !== undefined,
  });
};
