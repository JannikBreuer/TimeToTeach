import { QueryFunction, useQuery } from '@tanstack/react-query';
import { Dayjs } from 'dayjs';

import * as homeworkApi from '../../../services/homeworkSerive';
import { Student } from '../../../types/my/student/student';

type StudentHomeworkStatisticQueryKey = [
  key: string,
  deps: {
    studentId: string;
    courseId: string;
    from: Dayjs;
    to: Dayjs;
  },
];

// Todo: Update return value and invalidate query when updating data (or maybe just dont use any cache)
const fetchStudentHomeworkStatistic: QueryFunction<
  Student,
  StudentHomeworkStatisticQueryKey
> = async ({ queryKey }) => {
  const [, { studentId, courseId, from, to }] = queryKey;

  const { data } = await homeworkApi.getStudentHomeworkStatistic(
    studentId,
    courseId,
    from,
    to,
  );

  return data;
};

export const useStudentAttendanceStatistic = (
  studentId: string,
  courseId: string,
  from: Dayjs,
  to: Dayjs,
) => {
  return useQuery(
    ['studentHomeworkStatistic', { studentId, courseId, from, to }],
    fetchStudentHomeworkStatistic,
  );
};
