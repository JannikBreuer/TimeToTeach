import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as gradeApi from '../../../services/gradeService';
import { GradeType } from '../../../types/my/grade/gradeType';
import { CourseGradeEntry } from '../../../types/my/grade/courseGradeEntry';

export type DeleteGradeProps = {
  gradeId: string;
  gradeType: GradeType;
  relatedCourseId: string;
};

const deleteGrade = async (props: DeleteGradeProps) => {
  return (await gradeApi.deleteGrade(props.gradeId)).data;
};

export const useDeleteGrade = () => {
  const queryClient = useQueryClient();

  return useMutation<unknown, unknown, DeleteGradeProps>({
    mutationFn: deleteGrade,
    onSuccess: (_, request) => {
      queryClient.setQueryData<CourseGradeEntry[]>(
        [
          'courseGradeEntries',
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
    },
  });
};
