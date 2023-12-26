import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as studentApi from '../../../services/studentService';
import { StudentWithClassNames } from '../../../types/my/student/studentWithClassNames';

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

  return useMutation<StudentWithClassNames, unknown, UpdateStudentProps>({
    mutationFn: updateStudent,
    onSuccess: (updatedStudent) => {
      if (props?.onSuccessCallback) {
        props.onSuccessCallback();
      }

      queryClient.setQueryData<StudentWithClassNames[]>(
        ['students'],
        (oldData) => {
          if (!oldData) {
            return;
          }

          return [
            ...oldData.filter((x) => x.id !== updatedStudent.id),
            updatedStudent,
          ];
        },
      );

      queryClient.invalidateQueries({ queryKey: ['studentsByClass'] });
    },
  });
};
