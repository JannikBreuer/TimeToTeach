import { QueryFunction, useQuery } from '@tanstack/react-query';
import { Dayjs } from 'dayjs';

import * as courseGradeEntryService from '../../services/courseGradeEntryService';
import { GradeType } from '../../types/my/gradeType';
import { CourseGradeEntry } from '../../types/my/courseGradeEntry';

export type UseCourseGradeEntriesProps = {
  subjectId: string;
  classId: string;
  type: GradeType;
  from: Dayjs;
  to: Dayjs;
};

type CourseGradeEntriesKey = [
  key: string,
  deps: {
    subjectId: string;
    classId: string;
    type: GradeType;
    from: Dayjs;
    to: Dayjs;
  },
];

const fetchCourseGradeEntries: QueryFunction<
  CourseGradeEntry[],
  CourseGradeEntriesKey
> = async ({ queryKey }) => {
  const [, { subjectId, classId, type, from, to }] = queryKey;

  const { data } = await courseGradeEntryService.getCourseGradeEntries({
    subjectId,
    classId,
    type,
    from,
    to,
  });

  return data;
};

export const useCourseGradeEntries = (props: UseCourseGradeEntriesProps) => {
  return useQuery(
    [
      'courseGradeEntries',
      {
        subjectId: props.subjectId,
        classId: props.classId,
        type: props.type,
        from: props.from,
        to: props.to,
      },
    ],
    fetchCourseGradeEntries,
  );
};
