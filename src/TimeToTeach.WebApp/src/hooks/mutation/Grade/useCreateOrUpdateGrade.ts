import { useMutation, useQueryClient } from '@tanstack/react-query';

import { GradeType } from '../../../types/my/gradeType';
import * as gradeApi from '../../../services/gradeService';
import { Grade } from '../../../types/my/grade';

export type CreateGradeProps = {
  relatedClassId: string;
  relatedSubjectId: string;
  gradeType: GradeType;
  gradeWithSign: string;
  relatedStudentId: string;
  gradeFieldId: string;
};

const createOrUpdateGrade = async (createGradeRequest: CreateGradeProps) => {
  return (await gradeApi.createOrUpdateGrade(createGradeRequest)).data;
};

type useCreateGradeProps = {
  onSuccessCallback?: () => void;
  onErrorCallback?: (request: CreateGradeProps) => void;
};

export const useCreateOrUpdateGrade = (props?: useCreateGradeProps) => {
  const queryClient = useQueryClient();

  return useMutation<Grade, string, CreateGradeProps>({
    mutationFn: createOrUpdateGrade,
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

          return [...oldData.filter((x) => x.id != newGrade.id), newGrade];
        },
      );
    },
  });
};
