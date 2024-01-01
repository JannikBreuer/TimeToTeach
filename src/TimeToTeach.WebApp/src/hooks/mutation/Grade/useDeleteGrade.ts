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
      queryClient.setQueryData<Performance[]>(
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

          return oldData.filter((x) => x.id !== request.gradeId);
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
