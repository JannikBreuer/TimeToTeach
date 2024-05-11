import { httpClient } from '../httpClient';
import { CourseBookEntry } from '../types/my/courseBook/courseBookEntry';
import { CourseBookEntryInfo } from '../types/my/courseBook/courseBookEntryInfo';
import { CreateCourseBookEntryProps } from '../hooks/mutation/CourseBookEntry/useCreateCourseBookEntry';
import { UpdateCourseBookEntryProps } from '../hooks/mutation/CourseBookEntry/useUpdateCourseBookEntry';
import { objectToFormData } from '../helpers/formDataHelper';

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
  const formData = objectToFormData(request);

  return httpClient.post<CourseBookEntry>(
    getCourseBookEntryBaseUrl(request.courseId),
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    },
  );
}

export function updateCourseBookEntry(request: UpdateCourseBookEntryProps) {
  const formData = objectToFormData(request);

  return httpClient.patch<CourseBookEntry>(
    `${getCourseBookEntryBaseUrl(request.courseId)}/${
      request.courseBookEntryId
    }`,
    formData,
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
