import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as performanceService from '../../../services/performanceService';
import { Performance } from '../../../types/my/grade/performance';
import { getDateRangeFilter } from '../../../helpers/globalDateFilters';
import { invalidatePerformancesByGradeType } from '../../queries/Performance/performanceQueryInvalidation';

import { CreateOrUpdatePerformanceEntryProps } from './CreateOrUpdatePerformanceEntryProps';

const updatePerformanceEntry = async (
  props: CreateOrUpdatePerformanceEntryProps,
) => {
  if (!props.performanceId) {
    throw new Error(
      'PerformanceId cannot be null or empty if you want to edit a course grade entry.',
    );
  }

  return (
    await performanceService.updatePerformanceEntry(
      props.courseId,
      props.displayName,
      props.createdAtFilterDate,
      props.performanceId,
    )
  ).data;
};

type useEditGradeEntryProps = {
  onSuccessCallback?: () => void;
};

export const useUpdatePerformanceEntry = (props?: useEditGradeEntryProps) => {
  const queryClient = useQueryClient();

  return useMutation<Performance, string, CreateOrUpdatePerformanceEntryProps>({
    mutationFn: updatePerformanceEntry,
    onSuccess: (updatedPerformances, request) => {
      if (props?.onSuccessCallback) {
        props.onSuccessCallback();
      }

      const rangeFilter = getDateRangeFilter();

      queryClient.setQueryData<Performance[]>(
        [
          'performancesByGradeType',
          {
            courseId: request.courseId,
            type: request.type,
            from: rangeFilter.from.formatDateOnly(),
            to: rangeFilter.to.formatDateOnly(),
          },
        ],
        (oldData) => {
          if (!oldData) {
            return;
          }

          return [
            ...oldData.filter((x) => x.id != updatedPerformances.id),
            updatedPerformances,
          ];
        },
      );

      queryClient.invalidateQueries({
        queryKey: [
          'performancesByGradeTypeAndStudent',
          {
            courseId: request.courseId,
            type: request.type,
          },
        ],
      });

      invalidatePerformancesByGradeType({
        queryClient,
        courseId: request.courseId,
        gradeType: request.type,
      });
    },
  });
};
