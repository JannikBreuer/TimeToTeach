import { QueryFunction, useQuery } from '@tanstack/react-query';

import * as studentApi from '../../../services/studentService';
import { Student } from '../../../types/my/student/student';

type StudentQueryKey = [
  key: string,
  deps: {
    id: string;
  },
];

const fetchStudent: QueryFunction<Student, StudentQueryKey> = async ({
  queryKey,
}) => {
  const [, { id }] = queryKey;

  const { data } = await studentApi.getStudent(id);

  return data;
};

export const useStudent = (id: string) => {
  return useQuery({ queryKey: ['student', { id }], queryFn: fetchStudent });
};
