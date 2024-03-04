import { QueryFunction, useQuery } from '@tanstack/react-query';

import * as courseApi from '../../../services/courseService';
import { Course } from '../../../types/my/course/course';

type UseCourseByClassAndSubjectProps = {
  subjectId: string;
  classId: string;
};

type CourseKey = [
  key: string,
  deps: {
    subjectId: string;
    classId: string;
  },
];

const fetchCourse: QueryFunction<Course, CourseKey> = async ({ queryKey }) => {
  const [, { classId, subjectId }] = queryKey;

  const { data } = await courseApi.getCourseByClassAndSubjectId(
    classId,
    subjectId,
  );

  return data;
};

export const useCourseByClassAndSubject = (
  props: UseCourseByClassAndSubjectProps,
) => {
  return useQuery({
    queryKey: [
      'courseByClassAndSubject',
      { classId: props.classId, subjectId: props.subjectId },
    ],
    queryFn: fetchCourse,
  });
};
