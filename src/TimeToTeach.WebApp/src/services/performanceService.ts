import { Dayjs } from 'dayjs';

import { httpClient } from '../httpClient';
import { CalculatedGrade } from '../types/my/grade/calculatedGrade';
import { Performance } from '../types/my/grade/performance';
import { GradeSummary } from '../types/my/grade/gradeSummary';
import { GradeType } from '../types/my/grade/gradeType';

export function getPerformancesByGradeType(
  courseId: string,
  type: GradeType,
  from: Dayjs,
  to: Dayjs,
) {
  return httpClient.get<Performance[]>(getPerformanceBaseUrl(courseId), {
    params: {
      type,
      from: from.formatDateOnly(),
      to: to.formatDateOnly(),
    },
  });
}

export function getPerformancesByGradeTypeAndStudent(
  courseId: string,
  studentId: string,
  type: GradeType,
  from: Dayjs,
  to: Dayjs,
) {
  return httpClient.get<Performance[]>(
    `${getPerformanceBaseUrl(courseId)}/student/${studentId}`,
    {
      params: {
        type,
        from: from.formatDateOnly(),
        to: to.formatDateOnly(),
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
    `${getPerformanceBaseUrl(request.courseId)}/average-grades`,
    {
      params: {
        type: request.type,
        from: request.from,
        to: request.to,
      },
    },
  );
}

type GetGradeSummaries = {
  from: string;
  to: string;
  courseId: string;
};

export function getGradeSummaries(request: GetGradeSummaries) {
  return httpClient.get<GradeSummary[]>(
    `${getPerformanceBaseUrl(request.courseId)}/summaries`,
    {
      params: {
        from: request.from,
        to: request.to,
      },
    },
  );
}

type GetGradeSummary = {
  from: string;
  to: string;
  courseId: string;
  studentId: string;
};

export function getGradeSummary(request: GetGradeSummary) {
  return httpClient.get<GradeSummary>(
    `${getPerformanceBaseUrl(request.courseId)}/summaries/student/${
      request.studentId
    }`,
    {
      params: {
        from: request.from,
        to: request.to,
      },
    },
  );
}

export function createPerformanceEntry(
  courseId: string,
  displayName: string,
  type: GradeType,
  createdAt: Dayjs,
) {
  return httpClient.post<Performance>(getPerformanceBaseUrl(courseId), {
    displayName,
    type,
    createdAt: createdAt.formatDateOnly(),
  });
}

export function updatePerformanceEntry(
  courseId: string,
  displayName: string,
  createdAtFilterDate: Dayjs,
  performanceId: string,
) {
  return httpClient.patch<Performance>(
    `${getPerformanceBaseUrl(courseId)}/${performanceId}`,
    {
      displayName,
      createdAtFilterDate: createdAtFilterDate.formatDateOnly(),
    },
  );
}

export function deletePerformanceEntry(
  performanceId: string,
  courseId: string,
) {
  return httpClient.delete(
    `${getPerformanceBaseUrl(courseId)}/${performanceId}`,
  );
}

function getPerformanceBaseUrl(courseId: string) {
  return `/courses/${courseId}/performances`;
}
