import { Dayjs } from 'dayjs';

import { httpClient } from '../httpClient';
import { DueHomework } from '../types/my/homework/dueHomework';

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

function getHomeworkBaseUrl(courseId: string) {
  return `/courses/${courseId}/homeworks`;
}
