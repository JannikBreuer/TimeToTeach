import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as studentApi from '../../services/studentService';
import { Student } from '../../types/my/student';

export type CreateStudentProps = {
  firstName: string;
  lastName: string;
  classes: string[];
};

const createStudent = async (props: CreateStudentProps) => {
  return (await studentApi.createStudent(props)).data;
};

type useCreateStudentProps = {
  onSuccessCallback?: () => void;
};

export const useCreateStudent = (props?: useCreateStudentProps) => {
  const queryClient = useQueryClient();

  return useMutation<Student, string, CreateStudentProps>({
    mutationFn: createStudent,
    onSuccess: (newStudent) => {
      if (props?.onSuccessCallback) {
        props.onSuccessCallback();
      }

      queryClient.setQueryData<Student[]>(['students'], (oldData) => {
        if (!oldData) {
          return;
        }

        return [...oldData, newStudent];
      });
    },
  });
};
