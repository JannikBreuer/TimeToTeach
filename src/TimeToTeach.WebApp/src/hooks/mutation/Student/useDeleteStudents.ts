import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as studentApi from '../../../services/studentService';
import { StudentWithClassNames } from '../../../types/my/student/studentWithClassNames';

export type DeleteStudentsProps = {
  studentIds: string[];
};

const deleteStudents = async (props: DeleteStudentsProps) => {
  return (await studentApi.deleteStudents(props)).data;
};

type useDeleteStudentsProps = {
  onSuccessCallback?: () => void;
};

export const useDeleteStudents = (props?: useDeleteStudentsProps) => {
  const queryClient = useQueryClient();

  return useMutation<unknown, unknown, DeleteStudentsProps>({
    mutationFn: deleteStudents,
    onSuccess: (_, request) => {
      if (props?.onSuccessCallback) {
        props.onSuccessCallback();
      }

      queryClient.setQueryData<StudentWithClassNames[]>(
        ['students'],
        (oldData) => {
          if (!oldData) {
            return;
          }

          return oldData.filter((x) => !request.studentIds.includes(x.id));
        },
      );
    },
  });
};
