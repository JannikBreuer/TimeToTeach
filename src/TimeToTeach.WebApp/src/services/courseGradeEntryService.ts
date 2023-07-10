import { CreateCourseGradeEntryProps } from '../hooks/mutation/CourseGradeEntry/useCreateCourseGradeEntry';
import { UseCourseGradeEntriesProps } from '../hooks/queries/useCourseGradeEntries';
import { httpClient } from '../httpClient';
import { CalculatedGrade } from '../types/my/averageGrade';
import { CourseGradeEntry } from '../types/my/courseGradeEntry';
import { GradeSummary } from '../types/my/gradeSummary';
import { GradeType } from '../types/my/gradeType';
import { UseGradeSummariesProps } from '../hooks/queries/useGradeSummaries';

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

type getAverageGradesProps = {
  type: GradeType;
  from: string;
  to: string;
  subjectId: string;
  classId: string;
};

export function getAverageGrades(request: getAverageGradesProps) {
  return httpClient.get<CalculatedGrade[]>(
    `${getCourseGradeEntryBaseUrl(
      request.subjectId,
      request.classId,
    )}/average-grades`,
    {
      params: {
        type: request.type,
        from: request.from,
        to: request.to,
      },
    },
  );
}

type getGradeSummaries = {
  from: string;
  to: string;
  subjectId: string;
  classId: string;
};

export function getGradeSummaries(request: getGradeSummaries) {
  return httpClient.get<GradeSummary[]>(
    `${getCourseGradeEntryBaseUrl(request.subjectId, request.classId)}/summary`,
    {
      params: {
        from: request.from,
        to: request.to,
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
      createdAt: request.createdAt.formatDateOnly(),
    },
  );
}

function getCourseGradeEntryBaseUrl(subjectId: string, classId: string) {
  return `/subjects/${subjectId}/classes/${classId}/course-grade-entries`;
}
