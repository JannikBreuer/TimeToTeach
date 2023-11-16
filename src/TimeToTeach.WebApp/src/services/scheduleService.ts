import { UpdateScheduleStartDateProps } from '../hooks/mutation/Schedule/useUpdateScheduleStartDate';
import { CreateScheduleDayEntryProps } from '../hooks/mutation/Schedule/useCreateScheduleEntry';
import { DeleteScheduleEntryProps } from '../hooks/mutation/Schedule/useDeleteScheduleEntry';
import { httpClient } from '../httpClient';
import { CourseSchedule } from '../types/my/schedule/courseSchedule';
import { CourseScheduleDayEntry } from '../types/my/schedule/courseScheduleDayEntry';

export function getActiveSchedule(courseId: string) {
  return httpClient.get<CourseSchedule>(
    `${getScheduleBaseUrl(courseId)}/active`,
  );
}

export function getSchedule(courseId: string, multiWeekSchedule: boolean) {
  return httpClient.get<CourseSchedule>(`${getScheduleBaseUrl(courseId)}`, {
    params: { multiWeekSchedule },
  });
}

export function createScheduleDayEntry(request: CreateScheduleDayEntryProps) {
  return httpClient.post<CourseScheduleDayEntry>(
    `${getScheduleBaseUrl(request.courseId)}/${request.scheduleId}/entries`,
    {
      hours: request.hours,
      dayOfWeek: request.dayOfWeek,
      cycle: request.cycle,
    },
  );
}

export function updateScheduleStartDate(request: UpdateScheduleStartDateProps) {
  return httpClient.patch<CourseSchedule>(
    `${getScheduleBaseUrl(request.courseId)}/${request.scheduleId}/startDate`,
    {
      newStartDate: request.newStartDate.formatDateOnly(),
    },
  );
}

export function updateScheduleStatus(
  scheduleId: string,
  courseId: string,
  newStatus: boolean,
) {
  return httpClient.patch<CourseSchedule>(
    `${getScheduleBaseUrl(courseId)}/${scheduleId}/status`,
    {
      newStatus,
    },
  );
}

export function deleteScheduleEntry(request: DeleteScheduleEntryProps) {
  return httpClient.delete(
    `${getScheduleBaseUrl(request.courseId)}/${request.scheduleId}/entries/`,
    {
      data: {
        dayOfWeek: request.dayOfWeek,
        cycle: request.cycle,
      },
    },
  );
}

function getScheduleBaseUrl(courseId: string) {
  return `/courses/${courseId}/schedules`;
}
