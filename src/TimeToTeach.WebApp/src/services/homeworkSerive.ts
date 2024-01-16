import { Dayjs } from 'dayjs';

import { httpClient } from '../httpClient';
import { DueHomework } from '../types/my/homework/dueHomework';
import { HomeWorkStatus } from '../types/my/homework/homeWorkStatus';

export function getDueHomeworks(courseId: string, date: Dayjs, hour: number) {
  return httpClient.get<DueHomework[]>(
    `${getHomeworkBaseUrl(courseId)}/duehomeworks`,
    {
      params: {
        date: date.formatDateOnly(),
        hour,
      },
    },
  );
}

export function getStudentHomeworkStatistic(
  studentId: string,
  courseId: string,
  from: Dayjs,
  to: Dayjs,
) {
  return httpClient.get<Record<HomeWorkStatus, number>>(
    `${getHomeworkBaseUrl(courseId)}/students/${studentId}/homeworkstatistic`,
    {
      params: {
        from: from.formatDateOnly(),
        to: to.formatDateOnly(),
      },
    },
  );
}

function getHomeworkBaseUrl(courseId: string) {
  return `/courses/${courseId}/homeworks`;
}
