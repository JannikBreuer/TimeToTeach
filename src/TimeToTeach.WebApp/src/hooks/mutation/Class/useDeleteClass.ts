import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as classApi from '../../../services/classService';
import { ClassDetail } from '../../../types/my/class';
import { StudentWithClassNames } from '../../../types/my/studentWithClassNames';

export type DeleteClassProps = {
  name: string;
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

      queryClient.setQueryData<ClassDetail[]>(['classes'], (oldData) => {
        if (!oldData) {
          return;
        }

        return oldData.filter((x) => x.name !== request.name);
      });

      queryClient.invalidateQueries({ queryKey: ['classesBySubject'] });

      queryClient.invalidateQueries({
        queryKey: ['classByName', { className: request.name }],
      });

      queryClient.setQueriesData<StudentWithClassNames[]>(
        ['students'],
        (oldData) => {
          if (!oldData) {
            return;
          }

          oldData
            .filter((x) => x.classes.includes(request.name))
            .forEach(
              (s) => (s.classes = s.classes.filter((c) => c != request.name)),
            );

          return oldData;
        },
      );
    },
  });
};
