import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as classApi from '../../../services/classService';
import { ClassDetail } from '../../../types/my/class/class';
import { StudentWithClassNames } from '../../../types/my/student/studentWithClassNames';
import { Course } from '../../../types/my/course/course';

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

      queryClient.removeQueries({
        queryKey: ['classByName', { className: request.name }],
      });

      queryClient.setQueriesData<Course[]>(
        { queryKey: ['courses'] },
        (oldData) => {
          if (!oldData) {
            return;
          }

          return oldData.filter((x) => x.class.name != request.name);
        },
      );

      queryClient.setQueriesData<StudentWithClassNames[]>(
        { queryKey: ['students'] },
        (oldData) => {
          if (!oldData) {
            return;
          }

          oldData
            .filter((x) => x.classNames.includes(request.name))
            .forEach(
              (s) => (s.classNames = s.classNames.filter((c) => c != request.name)),
            );

          return oldData;
        },
      );
    },
  });
};
