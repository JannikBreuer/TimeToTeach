import { httpClient } from '../httpClient';
import { CourseSchedule } from '../types/my/courseSchedule';

type getScheduleProps = {
  courseId: string;
};

export function getSchedule(request: getScheduleProps) {
  return httpClient.get<CourseSchedule>(
    `${getScheduleBaseUrl(request.courseId)}`,
  );
}

export function createSchedule(reqeuest:)

function getScheduleBaseUrl(courseId: string) {
  return `/courses/${courseId}/schedule`;
}
