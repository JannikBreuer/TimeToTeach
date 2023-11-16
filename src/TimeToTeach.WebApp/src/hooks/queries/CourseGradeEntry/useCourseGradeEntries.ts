import { QueryFunction, useQuery } from '@tanstack/react-query';

import * as courseGradeEntryService from '../../../services/courseGradeEntryService';
import { GradeType } from '../../../types/my/grade/gradeType';
import { CourseGradeEntry } from '../../../types/my/grade/courseGradeEntry';

export type UseCourseGradeEntriesProps = {
  courseId: string;
  type: GradeType;
};

type CourseGradeEntriesKey = [
  key: string,
  deps: {
    courseId: string;
    type: GradeType;
  },
];

const fetchCourseGradeEntries: QueryFunction<
  CourseGradeEntry[],
  CourseGradeEntriesKey
> = async ({ queryKey }) => {
  const [, { courseId, type }] = queryKey;

  const { data } = await courseGradeEntryService.getCourseGradeEntries({
    courseId,
    type,
  });

  return data;
};

export const useCourseGradeEntries = (props: UseCourseGradeEntriesProps) => {
  return useQuery(
    [
      'courseGradeEntries',
      {
        courseId: props.courseId,
        type: props.type,
      },
    ],
    fetchCourseGradeEntries,
  );
};
