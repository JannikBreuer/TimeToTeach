import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as gradeApi from '../../../services/gradeService';
import { GradeType } from '../../../types/my/gradeType';
import { Grade } from '../../../types/my/grade';
import { CourseGradeEntry } from '../../../types/my/courseGradeEntry';

export type DeleteGradeProps = {
  gradeId: string;
  relatedClassId: string;
  gradeType: GradeType;
  relatedSubjectId: string;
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
            subjectId: request.relatedSubjectId,
            classId: request.relatedClassId,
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
