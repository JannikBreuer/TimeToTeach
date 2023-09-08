import dayjs, { Dayjs } from 'dayjs';

import { CreateOrUpdateCourseGradeEntryProps } from '../hooks/mutation/CourseGradeEntry/createOrUpdateCourseGradeEntryDto';
import { UseCourseGradeEntriesProps } from '../hooks/queries/CourseGradeEntry/useCourseGradeEntries';
import { httpClient } from '../httpClient';
import { CalculatedGrade } from '../types/my/averageGrade';
import { CourseGradeEntry } from '../types/my/courseGradeEntry';
import { GradeSummary } from '../types/my/gradeSummary';
import { GradeType } from '../types/my/gradeType';

export function getCourseGradeEntries(request: UseCourseGradeEntriesProps) {
  return httpClient.get<CourseGradeEntry[]>(
    getCourseGradeEntryBaseUrl(request.courseId),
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
  courseId: string;
};

export function getAverageGrades(request: getAverageGradesProps) {
  return httpClient.get<CalculatedGrade[]>(
    `${getCourseGradeEntryBaseUrl(request.courseId)}/average-grades`,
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
  courseId: string;
};

export function getGradeSummaries(request: getGradeSummaries) {
  return httpClient.get<GradeSummary[]>(
    `${getCourseGradeEntryBaseUrl(request.courseId)}/summary`,
    {
      params: {
        from: request.from,
        to: request.to,
      },
    },
  );
}

export function createCourseGradeEntry(
  courseId: string,
  displayName: string,
  type: GradeType,
  createdAt: Dayjs,
) {
  return httpClient.post<CourseGradeEntry>(
    getCourseGradeEntryBaseUrl(courseId),
    {
      displayName,
      type,
      createdAt: createdAt.formatDateOnly(),
    },
  );
}

export function updateCourseGradeEntry(
  courseId: string,
  displayName: string,
  createdAtFilterDate: Dayjs,
  courseGradeEntryId: string,
) {
  return httpClient.patch<CourseGradeEntry>(
    `${getCourseGradeEntryBaseUrl(courseId)}/${courseGradeEntryId}`,
    {
      displayName,
      createdAtFilterDate: createdAtFilterDate.formatDateOnly(),
    },
  );
}

export function deleteCourseGradeEntry(
  courseGradeEntryId: string,
  courseId: string,
) {
  return httpClient.delete(
    `${getCourseGradeEntryBaseUrl(courseId)}/${courseGradeEntryId}`,
  );
}

function getCourseGradeEntryBaseUrl(courseId: string) {
  return `/courses/${courseId}/course-grade-entries`;
}
