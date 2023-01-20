import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as classApi from '../../services/classService';
import { ClassDetail } from '../../types/my/class';

export type RenameClassProps = {
  currentClassName: string;
  subjectName: string;
  newClassName: string;
};

const renameClass = async (props: RenameClassProps) => {
  return await (
    await classApi.renameClass(props)
  ).data;
};

export const useRenameClass = () => {
  const queryClient = useQueryClient();

  return useMutation<ClassDetail, unknown, RenameClassProps>({
    mutationFn: renameClass,
    onSuccess: (renamedClass, request) => {
      queryClient.setQueryData<ClassDetail[]>(
        ['classes', request.subjectName],
        (oldData) => {
          if (!oldData) {
            return;
          }

          return [
            ...oldData.filter((x) => x.name !== request.currentClassName),
            renamedClass,
          ];
        },
      );
    },
  });
};
