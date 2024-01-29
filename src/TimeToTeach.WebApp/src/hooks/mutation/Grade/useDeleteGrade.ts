import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as gradeApi from '../../../services/gradeService';
import { GradeType } from '../../../types/my/grade/gradeType';
import { Performance } from '../../../types/my/grade/performance';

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

export const useDeleteGrade = () => {
  const queryClient = useQueryClient();

  return useMutation<unknown, unknown, DeleteGradeProps>({
    mutationFn: deleteGrade,
    onSuccess: (_, request) => {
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
    },
  });
};
