import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as performanceService from '../../../services/performanceService';
import { Performance } from '../../../types/my/grade/performance';
import { GradeType } from '../../../types/my/grade/gradeType';
import { getDateRangeFilter } from '../../../helpers/globalDateFilters';
import { invalidatePerformancesByGradeType } from '../../queries/Performance/performanceQueryInvalidation';

export type DeletePerformanceProps = {
  performanceId: string;
  courseId: string;
  gradeType: GradeType;
};

const deletePerformance = async (props: DeletePerformanceProps) => {
  return (
    await performanceService.deletePerformanceEntry(
      props.performanceId,
      props.courseId,
    )
  ).data;
};

type useDeletePerformanceProps = {
  onSuccessCallback?: () => void;
};

export const useDeletePerformanceEntry = (
  props?: useDeletePerformanceProps,
) => {
  const queryClient = useQueryClient();

  return useMutation<unknown, unknown, DeletePerformanceProps>({
    mutationFn: deletePerformance,
    onSuccess: (_, request) => {
      if (props?.onSuccessCallback) {
        props.onSuccessCallback();
      }

      const rangeFilter = getDateRangeFilter();

      queryClient.setQueryData<Performance[]>(
        [
          'performancesByGradeType',
          {
            courseId: request.courseId,
            type: request.gradeType,
            from: rangeFilter.from.formatDateOnly(),
            to: rangeFilter.to.formatDateOnly(),
          },
        ],
        (oldData) => {
          if (!oldData) {
            return;
          }

          return oldData.filter((x) => x.id !== request.performanceId);
        },
      );

      queryClient.invalidateQueries({
        queryKey: [
          'performancesByGradeTypeAndStudent',
          {
            courseId: request.courseId,
            type: request.gradeType,
          },
        ],
      });

      invalidatePerformancesByGradeType({
        queryClient,
        courseId: request.courseId,
        gradeType: request.gradeType,
      });
    },
  });
};
