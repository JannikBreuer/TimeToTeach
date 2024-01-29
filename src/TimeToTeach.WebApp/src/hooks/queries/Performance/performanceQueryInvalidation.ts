import { QueryClient } from '@tanstack/react-query';

import { GradeType } from '../../../types/my/grade/gradeType';
import { getDateRangeFilter } from '../../../helpers/globalDateFilters';

import { GetPerformancesKey } from './usePerformancesByGradeType';

type InvalidatePerformanceQueriesProps = {
  courseId: string;
  gradeType: GradeType;
  queryClient: QueryClient;
  relatedStudentId: string;
};

export function invalidatePerformanceQueries(
  props: InvalidatePerformanceQueriesProps,
) {
  props.queryClient.invalidateQueries({
    queryKey: [
      'averageGrades',
      {
        courseId: props.courseId,
        type: props.gradeType,
      },
    ],
  });

  props.queryClient.invalidateQueries({
    queryKey: [
      'gradeSummaries',
      {
        courseId: props.courseId,
      },
    ],
  });

  props.queryClient.invalidateQueries({
    queryKey: [
      'gradeSummary',
      {
        courseId: props.courseId,
        studentId: props.relatedStudentId,
      },
    ],
  });

  props.queryClient.invalidateQueries({
    queryKey: [
      'performancesByGradeTypeAndStudent',
      {
        courseId: props.courseId,
        type: props.gradeType,
        studentId: props.relatedStudentId,
      },
    ],
  });

  invalidatePerformancesByGradeType({ ...props });
}

type InvalidatePerformancesByGradeType = {
  queryClient: QueryClient;
  courseId: string;
  gradeType: GradeType;
};

// This method invalidates all performancesByGradeType that are not equal to the current dateRangeFilter
export function invalidatePerformancesByGradeType(
  props: InvalidatePerformancesByGradeType,
) {
  const rangeFilter = getDateRangeFilter();

  props.queryClient.invalidateQueries({
    queryKey: [
      'performancesByGradeType',
      {
        courseId: props.courseId,
        type: props.gradeType,
      },
    ],
    predicate: (query) => {
      const keys = query.queryKey as GetPerformancesKey;

      return (
        keys[1].from !== rangeFilter.from.formatDateOnly() &&
        keys[1].to !== rangeFilter.to.formatDateOnly()
      );
    },
  });
}
