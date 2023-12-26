import { httpClient } from '../httpClient';
import { Course } from '../types/my/course/course';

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

export function createCoursesForOneSubject(
  subjectId: string,
  classIds: string[],
) {
  return httpClient.post(`${courseBaseUrl}/create-multiple-for-one-subject`, {
    subjectId,
    classIds,
  });
}

export function deleteCourse(courseId: string) {
  return httpClient.delete(`${courseBaseUrl}/${courseId}`);
}

export function getCourses() {
  return httpClient.get(courseBaseUrl);
}
