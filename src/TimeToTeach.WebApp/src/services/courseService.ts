import { httpClient } from '../httpClient';
import { Course } from '../types/my/course';

const courseBaseUrl = '/courses';

export function getCourseByClassAndSubjectId(
  classId: string,
  subjectId: string,
) {
  return httpClient.get(courseBaseUrl, {
    params: {
      classId,
      subjectId,
    },
  });
}

export function getCourseById(courseId: string) {
  return httpClient.get(`${courseBaseUrl}/${courseId}`);
}

export function createCourse(classId: string, subjectId: string) {
  return httpClient.post<Course>(courseBaseUrl, {
    classId,
    subjectId,
  });
}

export function deleteCourse(className: string, subjectName: string) {
  return httpClient.delete(`${courseBaseUrl}/`, {
    params: {
      subjectName,
      className,
    },
  });
}

export function getCourses() {
  return httpClient.get(courseBaseUrl);
}
