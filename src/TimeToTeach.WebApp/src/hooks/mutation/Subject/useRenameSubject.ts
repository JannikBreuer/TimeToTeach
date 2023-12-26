import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as subjectApi from '../../../services/subjectService';
import { Subject } from '../../../types/my/subject/subject';

export type RenameSubjectProps = {
  currentSubjectName: string;
  newSubjectName: string;
};

const renameSubject = async (props: RenameSubjectProps) => {
  return (await subjectApi.renameSubject(props)).data;
};

type useRenameSubjectProps = {
  onSuccessCallback?: () => void;
};

export const useRenameSubject = (props?: useRenameSubjectProps) => {
  const queryClient = useQueryClient();

  return useMutation<Subject, unknown, RenameSubjectProps>({
    mutationFn: renameSubject,
    onSuccess: (renamedSubject, request) => {
      if (props?.onSuccessCallback) {
        props.onSuccessCallback();
      }

      queryClient.invalidateQueries({
        queryKey: [
          'subjectByName',
          { subjectName: request.currentSubjectName },
        ],
      });

      queryClient.setQueryData<Subject[]>(['subjects'], (oldData) => {
        if (!oldData) {
          return;
        }

        return [
          ...oldData.filter((x) => x.name !== request.currentSubjectName),
          renamedSubject,
        ];
      });
    },
  });
};
