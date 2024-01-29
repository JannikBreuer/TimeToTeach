import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as performanceService from '../../../services/performanceService';
import { Performance } from '../../../types/my/grade/performance';
import { invalidatePerformancesByGradeType } from '../../queries/Performance/performanceQueryInvalidation';
import { getDateRangeFilter } from '../../../helpers/globalDateFilters';

import { CreateOrUpdatePerformanceEntryProps } from './CreateOrUpdatePerformanceEntryProps';

const createPerformanceEntry = async (
  props: CreateOrUpdatePerformanceEntryProps,
) => {
  return (
    await performanceService.createPerformanceEntry(
      props.courseId,
      props.displayName,
      props.type,
      props.createdAtFilterDate,
    )
  ).data;
};

type useCreateGradeEntryProps = {
  onSuccessCallback?: () => void;
};

export const useCreatePerformanceEntry = (props?: useCreateGradeEntryProps) => {
  const queryClient = useQueryClient();

  return useMutation<Performance, string, CreateOrUpdatePerformanceEntryProps>({
    mutationFn: createPerformanceEntry,
    onSuccess: (newPerformanceEntry, request) => {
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

          return [...oldData, newPerformanceEntry];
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
