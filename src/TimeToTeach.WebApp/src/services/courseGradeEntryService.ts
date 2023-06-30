import { CreateCourseGradeEntryProps } from '../hooks/mutation/CourseGradeEntry/useCreateCourseGradeEntry';
import { UseAverageGradesProps } from '../hooks/queries/useAverageGrades';
import { UseCourseGradeEntriesProps } from '../hooks/queries/useCourseGradeEntries';
import { UseEndGradesProps } from '../hooks/queries/useEndGrades';
import { httpClient } from '../httpClient';
import { CalculatedGrade } from '../types/my/averageGrade';
import { CourseGradeEntry } from '../types/my/courseGradeEntry';

export function getCourseGradeEntries(request: UseCourseGradeEntriesProps) {
  return httpClient.get<CourseGradeEntry[]>(
    getCourseGradeEntryBaseUrl(request.subjectId, request.classId),
    {
      params: {
        type: request.type,
        from: request.from.formatDateOnly(),
        to: request.to.formatDateOnly(),
      },
    },
  );
}

export function getAverageGrades(request: UseAverageGradesProps) {
  return httpClient.get<CalculatedGrade[]>(
    getCourseGradeEntryBaseUrl(request.subjectId, request.classId),
    {
      params: {
        type: request.type,
        from: request.from.formatDateOnly(),
        to: request.to.formatDateOnly(),
      },
    },
  );
}

export function getEndGrades(request: UseEndGradesProps) {
  return httpClient.get<CalculatedGrade[]>(
    getCourseGradeEntryBaseUrl(request.subjectId, request.classId),
  );
}

export function createCourseGradeEntry(request: CreateCourseGradeEntryProps) {
  return httpClient.post<CourseGradeEntry>(
    getCourseGradeEntryBaseUrl(request.subjectId, request.classId),
    {
      displayName: request.displayName,
      type: request.type,
      createdAt: request.createdAt.formatDateOnly(),
    },
  );
}

function getCourseGradeEntryBaseUrl(subjectId: string, classId: string) {
  return `/subjects/${subjectId}/classes/${classId}/course-grade-entries`;
}
