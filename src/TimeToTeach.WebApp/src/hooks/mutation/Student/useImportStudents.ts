import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as studentApi from '../../../services/studentService';
import { CreateOrUpdateStudent } from '../../../types/my/student/createOrUpdateStudent';

export type ImportStudentsProps = {
  students: CreateOrUpdateStudent[];
  classNames: string[];
};

const importStudents = async (props: ImportStudentsProps) => {
  try {
    await studentApi.importStudents(props);
  } catch (error) {
    console.log();
  }
};

type useImportStudentsProps = {
  onSuccessCallback?: () => void;
};

export const useImportStudents = (props?: useImportStudentsProps) => {
  const queryClient = useQueryClient();

  return useMutation<void, unknown, ImportStudentsProps>({
    mutationFn: importStudents,
    onSuccess: () => {
      if (props?.onSuccessCallback) {
        props.onSuccessCallback();
      }

      // queryClient.invalidateQueries({ queryKey: ['students'] });

      // queryClient.invalidateQueries({ queryKey: ['studentsByClass'] });
    },
  });
};
