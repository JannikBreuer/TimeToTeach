import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as studentApi from '../../../services/studentService';
import { StudentWithClassNames } from '../../../types/my/student/studentWithClassNames';

export type DeleteStudentProps = {
  studentId: string;
};

const deleteStudent = async (props: DeleteStudentProps) => {
  return (await studentApi.deleteStudent(props)).data;
};

type useDeleteStudentProps = {
  onSuccessCallback?: () => void;
};

export const useDeleteStudent = (props?: useDeleteStudentProps) => {
  const queryClient = useQueryClient();

  return useMutation<unknown, unknown, DeleteStudentProps>({
    mutationFn: deleteStudent,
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

          return oldData.filter((x) => x.id !== request.studentId);
        },
      );

      queryClient.invalidateQueries({ queryKey: ['studentsByClass'] });
    },
  });
};
