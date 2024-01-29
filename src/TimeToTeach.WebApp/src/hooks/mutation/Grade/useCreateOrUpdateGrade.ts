import { useMutation, useQueryClient } from '@tanstack/react-query';

import { GradeType } from '../../../types/my/grade/gradeType';
import * as gradeApi from '../../../services/gradeService';
import { Grade } from '../../../types/my/grade/grade';
import { Performance } from '../../../types/my/grade/performance';
import { getDateRangeFilter } from '../../../helpers/globalDateFilters';
import { invalidatePerformanceQueries } from '../../queries/Performance/performanceQueryInvalidation';

export type CreateOrUpdateGradeProps = {
  relatedCourseId: string;
  gradeType: GradeType;
  gradePoints: number;
  relatedStudentId: string;
  relatedPerformanceId: string;
  comment: string;
};

const createOrUpdateGrade = async (request: CreateOrUpdateGradeProps) => {
  return (await gradeApi.createOrUpdateGrade(request)).data;
};

export const useCreateOrUpdateGrade = () => {
  const queryClient = useQueryClient();

  return useMutation<Grade, string, CreateOrUpdateGradeProps>({
    mutationFn: createOrUpdateGrade,
    onSuccess: (newGrade, request) => {
      invalidatePerformanceQueries({
        courseId: request.relatedCourseId,
        gradeType: request.gradeType,
        queryClient,
        relatedStudentId: request.relatedStudentId,
      });

      const rangeFilter = getDateRangeFilter();

      queryClient.setQueryData<Performance[]>(
        [
          'performancesByGradeType',
          {
            courseId: request.relatedCourseId,
            type: request.gradeType,
            from: rangeFilter.from.formatDateOnly(),
            to: rangeFilter.to.formatDateOnly(),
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
