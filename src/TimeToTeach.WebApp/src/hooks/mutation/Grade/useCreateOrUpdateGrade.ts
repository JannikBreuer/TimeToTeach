import { useMutation, useQueryClient } from '@tanstack/react-query';

import { GradeType } from '../../../types/my/gradeType';
import * as gradeApi from '../../../services/gradeService';
import { Grade } from '../../../types/my/grade';

export type CreateGradeProps = {
  relatedClassId: string;
  relatedSubjectId: string;
  gradeType: GradeType;
  gradePoints: number;
  relatedStudentId: string;
  gradeFieldId: string;
  comment: string;
};

const createOrUpdateGrade = async (createGradeRequest: CreateGradeProps) => {
  return (await gradeApi.createOrUpdateGrade(createGradeRequest)).data;
};

export const useCreateOrUpdateGrade = () => {
  const queryClient = useQueryClient();

  return useMutation<Grade, string, CreateGradeProps>({
    mutationFn: createOrUpdateGrade,
    onSuccess: (newGrade, request) => {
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

          return [...oldData.filter((x) => x.id != newGrade.id), newGrade];
        },
      );
    },
  });
};
