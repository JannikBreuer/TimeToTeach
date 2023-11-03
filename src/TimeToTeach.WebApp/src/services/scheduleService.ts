import { CreateScheduleProps } from '../hooks/mutation/Schedule/useCreateSchedule';
import { CreateScheduleDayEntryProps } from '../hooks/mutation/Schedule/useCreateScheduleEntry';
import { DeleteScheduleEntryProps } from '../hooks/mutation/Schedule/useDeleteScheduleEntry';
import { httpClient } from '../httpClient';
import { CourseSchedule } from '../types/my/courseSchedule';
import { CourseScheduleDayEntry } from '../types/my/courseScheduleDayEntry';

export function getSchedule(courseId: string) {
  return httpClient.get<CourseSchedule>(`${getScheduleBaseUrl(courseId)}`);
}

export function createSchedule(request: CreateScheduleProps) {
  return httpClient.post<CourseSchedule>(getScheduleBaseUrl(request.courseId), {
    startDate: request.startDate,
  });
}

export function createScheduleDayEntry(request: CreateScheduleDayEntryProps) {
  return httpClient.post<CourseScheduleDayEntry>(
    `${getScheduleBaseUrl(request.courseId)}/entries`,
    {
      hours: request.hours,
      dayOfWeek: request.dayOfWeek,
      cycle: request.cycle,
    },
  );
}

export function deleteScheduleEntry(request: DeleteScheduleEntryProps) {
  return httpClient.delete(`${getScheduleBaseUrl(request.courseId)}/entries/`, {
    data: {
      dayOfWeek: request.dayOfWeek,
      cycle: request.cycle,
    },
  });
}

function getScheduleBaseUrl(courseId: string) {
  return `/courses/${courseId}/schedule`;
}
