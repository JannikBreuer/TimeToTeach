import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as studentApi from '../../../services/studentService';
import { StudentWithClassNames } from '../../../types/my/student/studentWithClassNames';

export type CreateStudentProps = {
  firstName: string;
  lastName: string;
  relatedClassNames: string[];
};

const createStudent = async (props: CreateStudentProps) => {
  return (await studentApi.createStudent(props)).data;
};

type useCreateStudentProps = {
  onSuccessCallback?: () => void;
};

export const useCreateStudent = (props?: useCreateStudentProps) => {
  const queryClient = useQueryClient();

  return useMutation<StudentWithClassNames, string, CreateStudentProps>({
    mutationFn: createStudent,
    onSuccess: (newStudent) => {
      if (props?.onSuccessCallback) {
        props.onSuccessCallback();
      }

      queryClient.setQueryData<StudentWithClassNames[]>(
        ['students'],
        (oldData) => {
          if (!oldData) {
            return;
          }

          return [...oldData, newStudent];
        },
      );

      // Todo: Update all queries where querykey (classnames) is contained in relatedClassNames
      queryClient.invalidateQueries({ queryKey: ['studentsByClass'] });
    },
  });
};
