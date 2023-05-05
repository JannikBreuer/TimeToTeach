import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as classApi from '../../../services/classService';
import { ClassDetail } from '../../../types/my/class';
import { ClassWithStudents } from '../../../types/my/classWithStudents';
import { GradeWeighting } from '../../../types/my/gradeWeighting';

export type UpdateClassProps = {
  currentClassName: string;
  newClassName: string;
  studentIds: string[];
  gradeWeightings: GradeWeighting[];
};

const updateClass = async (props: UpdateClassProps) => {
  return (await classApi.updateClass(props)).data;
};

type UseUpdateClassProps = {
  onSuccessCallback?: () => void;
};

export const useUpdateClass = (props?: UseUpdateClassProps) => {
  const queryClient = useQueryClient();

  return useMutation<ClassWithStudents, unknown, UpdateClassProps>({
    mutationFn: updateClass,
    onSuccess: (updatedClass, request) => {
      if (props?.onSuccessCallback) {
        props.onSuccessCallback();
      }

      queryClient.invalidateQueries({ queryKey: ['classesBySubject'] });

      queryClient.invalidateQueries({
        queryKey: ['classByName', { className: request.currentClassName }],
      });

      queryClient.setQueryData<ClassDetail[]>(['classes'], (oldData) => {
        if (!oldData) {
          return;
        }

        return [
          ...oldData.filter((x) => x.name !== request.currentClassName),
          {
            name: updatedClass.name,
            createdAt: updatedClass.createdAt,
            id: updatedClass.id,
            gradeWeightings: updatedClass.gradeWeightings,
          },
        ];
      });

      // Todo: Maybe find a way to update the data from the query directly.
      queryClient.invalidateQueries(['students']);
    },
  });
};
