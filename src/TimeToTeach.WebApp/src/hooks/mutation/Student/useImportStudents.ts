import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as studentApi from '../../../services/studentService';
import { StudentWithClassNames } from '../../../types/my/student/studentWithClassNames';
import { CreateOrUpdateStudent } from '../../../types/my/student/createOrUpdateStudent';

export type ImportStudentsProps = {
  students: CreateOrUpdateStudent[];
  classes: string[];
};

const importStudents = async (props: ImportStudentsProps) => {
  return (await studentApi.ImportStudents(props)).data;
};

type useImportStudentsProps = {
  onSuccessCallback?: () => void;
};

export const useImportStudents = (props?: useImportStudentsProps) => {
  const queryClient = useQueryClient();

  return useMutation<StudentWithClassNames, string, ImportStudentsProps>({
    mutationFn: importStudents,
    onSuccess: () => {
      if (props?.onSuccessCallback) {
        props.onSuccessCallback();
      }

      queryClient.invalidateQueries({ queryKey: ['students'] });

      queryClient.invalidateQueries({ queryKey: ['studentsByClass'] });
    },
  });
};
