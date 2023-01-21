import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as classApi from '../../services/classService';
import { ClassDetail } from '../../types/my/class';

export type DeleteClassProps = {
  name: string;
  subjectName: string;
};

const deleteClass = async (props: DeleteClassProps) => {
  return await (
    await classApi.deleteClass(props)
  ).data;
};

type useDeleteClassProps = {
  onSuccessCallback?: () => void;
};

export const useDeleteClass = (props?: useDeleteClassProps) => {
  const queryClient = useQueryClient();

  return useMutation<unknown, unknown, DeleteClassProps>({
    mutationFn: deleteClass,
    onSuccess: (_, request) => {
      if (props?.onSuccessCallback) {
        props.onSuccessCallback();
      }

      queryClient.setQueryData<ClassDetail[]>(
        ['classes', { subjectName: request.subjectName }],
        (oldData) => {
          if (!oldData) {
            return;
          }

          return oldData.filter((x) => x.name !== request.name);
        },
      );
    },
  });
};
