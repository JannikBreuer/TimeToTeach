import { useMutation, useQueryClient } from '@tanstack/react-query';

import { GradeType } from '../../../types/my/gradeType';
import * as gradeApi from '../../../services/gradeService';
import { Grade } from '../../../types/my/grade';

type CreateGrade = {
  gradeWithSign: number;
  relatedStudentId: string;
};

export type CreateGradesProps = {
  newGrades: CreateGrade;
  relatedClassId: string;
  relatedSubjectId: string;
  gradeType: GradeType;
};

const createGrades = async (createGradeRequest: CreateGradesProps) => {
  return (await gradeApi.createGrades(createGradeRequest)).data;
};

type useCreateGradesProps = {
  onSuccessCallback?: () => void;
};

export const useCreateGrades = (props?: useCreateGradesProps) => {
  const queryClient = useQueryClient();

  return useMutation<Grade[], string, CreateGradesProps>({
    mutationFn: createGrades,
    onSuccess: (newGrades, request) => {
      if (props?.onSuccessCallback) {
        props.onSuccessCallback();
      }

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

          return [...oldData, ...newGrades];
        },
      );
    },
  });
};
