import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as subjectApi from '../../../services/subjectService';
import { Subject } from '../../../types/my/subject/subject';

type DeleteSubjectProps = {
  subjectName: string;
};

const deleteSubject = async (props: DeleteSubjectProps) => {
  await subjectApi.deleteSubject(props.subjectName);
};

type useDeleteSubjectProps = {
  onSuccessCallback?: () => void;
};

export const useDeleteSubject = (props?: useDeleteSubjectProps) => {
  const queryClient = useQueryClient();

  return useMutation<unknown, unknown, DeleteSubjectProps>({
    mutationFn: deleteSubject,
    onSuccess: (_, request) => {
      if (props?.onSuccessCallback) {
        props.onSuccessCallback();
      }

      queryClient.invalidateQueries({
        queryKey: ['subjectByName', { subjectName: request.subjectName }],
      });

      queryClient.setQueryData<Subject[]>(['subjects'], (oldData) => {
        if (!oldData) {
          return;
        }

        return oldData.filter((x) => x.name !== request.subjectName);
      });
    },
  });
};
