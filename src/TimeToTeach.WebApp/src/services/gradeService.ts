import { CreateGradeProps } from '../hooks/mutation/Grade/useCreateOrUpdateGrade';
import { httpClient } from '../httpClient';

export function createOrUpdateGrade(
  createOrUpdateGradeRequest: CreateGradeProps,
) {
  return httpClient.put(
    getGradeBaseUrl(
      createOrUpdateGradeRequest.relatedCourseId,
      createOrUpdateGradeRequest.relatedPerformanceId,
    ),
    { ...createOrUpdateGradeRequest },
  );
}

export function deleteGrade(
  courseId: string,
  performanceId: string,
  gradeId: string,
) {
  return httpClient.delete(
    `${getGradeBaseUrl(courseId, performanceId)}/${gradeId}`,
  );
}

function getGradeBaseUrl(courseId: string, performanceId: string) {
  return `/courses/${courseId}/performances/${performanceId}/grades`;
}
