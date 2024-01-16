import { QueryFunction, useQuery } from '@tanstack/react-query';
import { Dayjs } from 'dayjs';

import * as studentApi from '../../../services/studentService';
import { StudentAttendanceStatus } from '../../../types/my/student/studentAttendanceStatus';

type StudentAttendanceStatisticQueryKey = [
  key: string,
  deps: {
    studentId: string;
    courseId: string;
    from: Dayjs;
    to: Dayjs;
  },
];

// Todo: Update return value and invalidate query when updating data (or maybe just dont use any cache)
const fetchStudentAttendanceStatistic: QueryFunction<
  Record<string, number>,
  StudentAttendanceStatisticQueryKey
> = async ({ queryKey }) => {
  const [, { studentId, courseId, from, to }] = queryKey;

  const { data } = await studentApi.getStudentAttendanceStatistic(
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
    ['studentAttendanceStatistic', { studentId, courseId, from, to }],
    fetchStudentAttendanceStatistic,
  );
};
