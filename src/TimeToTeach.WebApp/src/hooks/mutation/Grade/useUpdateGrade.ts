import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as gradeApi from '../../../services/gradeService';
import { Grade } from '../../../types/my/grade';
import { GradeType } from '../../../types/my/gradeType';

export type UpdateGradeProps = {
  gradeId: string;
  newAmount: number;
  relatedClassId: string;
  relatedSubjectId: string;
  gradeType: GradeType;
};

const updateGrade = async (props: UpdateGradeProps) => {
  return (await gradeApi.updateGrade(props.gradeId, props.newAmount)).data;
};

export const useUpdateGrade = () => {
  const queryClient = useQueryClient();

  return useMutation<Grade, unknown, UpdateGradeProps>({
    mutationFn: updateGrade,
    onSuccess: (updatedGrade, request) => {
      queryClient.setQueryData<Grade[]>(
        [
          'GradesByClassSubjectAndType',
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

          return [
            ...oldData.filter((x) => x.id !== updatedGrade.id),
            updatedGrade,
          ];
        },
      );
    },
  });
};
