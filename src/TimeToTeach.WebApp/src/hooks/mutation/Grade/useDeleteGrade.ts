import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as gradeApi from '../../../services/gradeService';
import { GradeType } from '../../../types/my/grade/gradeType';
import { Performance } from '../../../types/my/grade/performance';
import { getDateRangeFilter } from '../../../helpers/globalDateFilters';
import { invalidatePerformanceQueries } from '../../queries/Performance/performanceQueryInvalidation';

export type DeleteGradeProps = {
  gradeId: string;
  gradeType: GradeType;
  relatedCourseId: string;
  relatedPerformanceId: string;

  // We need this parameter for invalidating other queries
  relatedStudentId: string;
};

const deleteGrade = async (props: DeleteGradeProps) => {
  return (
    await gradeApi.deleteGrade(
      props.relatedCourseId,
      props.relatedPerformanceId,
      props.gradeId,
    )
  ).data;
};

type UseDeleteGradeParams = {
  onSuccessCallback?: () => void;
};

export const useDeleteGrade = (props?: UseDeleteGradeParams) => {
  const queryClient = useQueryClient();

  return useMutation<unknown, unknown, DeleteGradeProps>({
    mutationFn: deleteGrade,
    onSuccess: (_, request) => {
      if (props?.onSuccessCallback) {
        props.onSuccessCallback();
      }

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
            (x) => x.id == request.relatedPerformanceId,
          )[0];

          // https://github.com/TanStack/query/issues/1535
          const updatedPerformanceEntry = {
            ...performanceToUpdate,
            grades: performanceToUpdate.grades.filter(
              (x) => x.id != request.gradeId,
            ),
          };

          return [
            ...oldData.filter((x) => x.id != request.relatedPerformanceId),
            updatedPerformanceEntry,
          ].sort((a, b) =>
            a.createdAtFilterDate.isAfter(b.createdAtFilterDate) ? 1 : -1,
          );
        },
      );
    },
  });
};
