import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as performanceService from '../../../services/performanceService';
import { Performance } from '../../../types/my/grade/performance';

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

      queryClient.setQueryData<Performance[]>(
        [
          'performancesByGradeType',
          {
            courseId: request.courseId,
            type: request.type,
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
    },
  });
};
