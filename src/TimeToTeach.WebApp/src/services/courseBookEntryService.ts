import { httpClient } from '../httpClient';
import { CourseBookEntry } from '../types/my/courseBook/courseBookEntry';
import { CourseBookEntryInfo } from '../types/my/courseBook/courseBookEntryInfo';
import { CreateCourseBookEntryProps } from '../hooks/mutation/CourseBookEntry/useCreateCourseBookEntry';
import { UpdateCourseBookEntryProps } from '../hooks/mutation/CourseBookEntry/useUpdateCourseBookEntry';

export function getAllCourseBookEntries(courseId: string) {
  return httpClient.get<CourseBookEntryInfo[]>(
    getCourseBookEntryBaseUrl(courseId),
  );
}

export function getCourseBookEntryBy(
  courseId: string,
  courseBookEntryId: string,
) {
  return httpClient.get<CourseBookEntry>(
    `${getCourseBookEntryBaseUrl(courseId)}/${courseBookEntryId}`,
  );
}

export function deleteCourseBookEntry(
  courseId: string,
  courseBookEntryId: string,
) {
  return httpClient.delete(
    `${getCourseBookEntryBaseUrl(courseId)}/${courseBookEntryId}`,
  );
}

export function createCourseBookEntry(request: CreateCourseBookEntryProps) {
  return httpClient.post<CourseBookEntry>(
    getCourseBookEntryBaseUrl(request.courseId),
    {
      date: request.date.formatDateOnly(),
      hour: request.hour,
      notes: request.notes,
      title: request.title,
      newPlannedHomeworks: request.newPlannedHomeworks.map((x) => ({
        title: x.title,
        plannedHour: x.plannedHour,
        plannedDate: x.plannedDate.formatDateOnly(),
      })),
      dueHomeworks: request.dueHomeworks,
      studentAttendances: request.studentAttendances,
    },
  );
}

export function updateCourseBookEntry(request: UpdateCourseBookEntryProps) {
  return httpClient.patch<CourseBookEntry>(
    `${getCourseBookEntryBaseUrl(request.courseId)}/${
      request.courseBookEntryId
    }`,
    {
      title: request.title,
      notes: request.notes,
      plannedHomeworks: request.plannedHomeworks.map((x) => ({
        ...x,
        plannedDate: x.plannedDate.formatDateOnly(),
      })),
      newPlannedHomeworks: request.newPlannedHomeworks.map((x) => ({
        title: x.title,
        plannedHour: x.plannedHour,
        plannedDate: x.plannedDate.formatDateOnly(),
      })),
      dueHomeworks: request.dueHomeworks,
      studentAttendances: request.studentAttendances,
    },
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    },
  );
}

function getCourseBookEntryBaseUrl(courseId: string) {
  return `/courses/${courseId}/coursebook/entries`;
}
