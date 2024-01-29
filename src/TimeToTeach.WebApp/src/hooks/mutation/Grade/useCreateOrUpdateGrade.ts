import { useMutation, useQueryClient } from '@tanstack/react-query';

import { GradeType } from '../../../types/my/grade/gradeType';
import * as gradeApi from '../../../services/gradeService';
import { Grade } from '../../../types/my/grade/grade';
import { Performance } from '../../../types/my/grade/performance';

export type CreateGradeProps = {
  relatedCourseId: string;
  gradeType: GradeType;
  gradePoints: number;
  relatedStudentId: string;
  relatedPerformanceId: string;
  comment: string;
};

const createOrUpdateGrade = async (createGradeRequest: CreateGradeProps) => {
  return (await gradeApi.createOrUpdateGrade(createGradeRequest)).data;
};

export const useCreateOrUpdateGrade = () => {
  const queryClient = useQueryClient();

  return useMutation<Grade, string, CreateGradeProps>({
    mutationFn: createOrUpdateGrade,
    onSuccess: (newGrade, request) => {
      queryClient.invalidateQueries({
        queryKey: [
          'averageGrades',
          {
            courseId: request.relatedCourseId,
            type: request.gradeType,
          },
        ],
      });

      queryClient.invalidateQueries({
        queryKey: [
          'gradeSummaries',
          {
            courseId: request.relatedCourseId,
          },
        ],
      });

      queryClient.invalidateQueries({
        queryKey: [
          'gradeSummary',
          {
            courseId: request.relatedCourseId,
            studentId: request.relatedStudentId,
          },
        ],
      });

      queryClient.invalidateQueries({
        queryKey: [
          'performancesByGradeTypeAndStudent',
          {
            courseId: request.relatedCourseId,
            type: request.gradeType,
            studentId: request.relatedStudentId,
          },
        ],
      });

      // We have to use setQueriesData instead of setQueryData because we do not have all query keys available
      queryClient.setQueriesData<Performance[]>(
        [
          'performancesByGradeType',
          {
            courseId: request.relatedCourseId,
            type: request.gradeType,
          },
        ],
        (oldData) => {
          if (!oldData) {
            return;
          }

          const performanceToUpdate = oldData.filter(
            (x) => x.id == newGrade.relatedPerformanceId,
          )[0];

          // https://github.com/TanStack/query/issues/1535
          const updatedPerformanceEntry = {
            ...performanceToUpdate,
            grades: [
              ...performanceToUpdate.grades.filter((x) => x.id != newGrade.id),
              newGrade,
            ],
          };

          return [
            ...oldData.filter((x) => x.id != newGrade.relatedPerformanceId),
            updatedPerformanceEntry,
          ].sort((a, b) =>
            a.createdAtFilterDate.isAfter(b.createdAtFilterDate) ? 1 : -1,
          );
        },
      );
    },
  });
};
