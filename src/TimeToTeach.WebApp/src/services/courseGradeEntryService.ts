import { CreateCourseGradeEntryProps } from '../hooks/mutation/CourseGradeEntry/useCreateCourseGradeEntry';
import { UseCourseGradeEntriesProps } from '../hooks/queries/useCourseGradeEntries';
import { httpClient } from '../httpClient';
import { CourseGradeEntry } from '../types/my/courseGradeEntry';

export function getCourseGradeEntries(request: UseCourseGradeEntriesProps) {
  return httpClient.get<CourseGradeEntry[]>(
    getCourseGradeEntryBaseUrl(request.subjectId, request.classId),
    {
      params: {
        type: request.type,
      },
    },
  );
}

export function createCourseGradeEntry(request: CreateCourseGradeEntryProps) {
  return httpClient.post<CourseGradeEntry>(
    getCourseGradeEntryBaseUrl(request.subjectId, request.classId),
    {
      displayName: request.displayName,
      type: request.type,
    },
  );
}

function getCourseGradeEntryBaseUrl(subjectId: string, classId: string) {
  return `/subjects/${subjectId}/classes/${classId}/course-grade-entries`;
}
