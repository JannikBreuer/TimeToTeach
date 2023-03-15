import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as studentApi from '../../services/studentService';
import { Student } from '../../types/my/student';

export type UpdateStudentProps = {
  id: string;
  firstName: string;
  lastName: string;
  relatedClassNames: string[];
};

const updateStudent = async (props: UpdateStudentProps) => {
  return (await studentApi.updateStudent(props)).data;
};

type UseUpdateStudentProps = {
  onSuccessCallback?: () => void;
};

export const useUpdateStudent = (props?: UseUpdateStudentProps) => {
  const queryClient = useQueryClient();

  return useMutation<Student, unknown, UpdateStudentProps>({
    mutationFn: updateStudent,
    onSuccess: (updatedStudent) => {
      if (props?.onSuccessCallback) {
        props.onSuccessCallback();
      }

      queryClient.setQueryData<Student[]>(['students'], (oldData) => {
        if (!oldData) {
          return;
        }

        return [
          ...oldData.filter((x) => x.id !== updatedStudent.id),
          updatedStudent,
        ];
      });
    },
  });
};
