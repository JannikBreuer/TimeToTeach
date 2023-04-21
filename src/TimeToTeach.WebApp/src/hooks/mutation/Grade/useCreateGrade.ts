import { useMutation, useQueryClient } from '@tanstack/react-query';

import { GradeType } from '../../../types/my/gradeType';
import * as gradeApi from '../../../services/gradeService';
import { Grade } from '../../../types/my/grade';

export type CreateGradeProps = {
  relatedClassId: string;
  relatedSubjectId: string;
  gradeType: GradeType;
  gradeNumber: number;
  relatedStudentId: string;
  gradeFieldId: string;
};

const createGrade = async (createGradeRequest: CreateGradeProps) => {
  return (await gradeApi.createGrade(createGradeRequest)).data;
};

type useCreateGradeProps = {
  onSuccessCallback?: () => void;
  onErrorCallback?: (request: CreateGradeProps) => void;
};

export const useCreateGrade = (props?: useCreateGradeProps) => {
  const queryClient = useQueryClient();

  return useMutation<Grade, string, CreateGradeProps>({
    mutationFn: createGrade,
    onError: (_, request) => {
      if (props?.onErrorCallback) {
        props.onErrorCallback(request);
      }
    },
    onSuccess: (newGrade, request) => {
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

          return [...oldData, newGrade];
        },
      );
    },
  });
};
