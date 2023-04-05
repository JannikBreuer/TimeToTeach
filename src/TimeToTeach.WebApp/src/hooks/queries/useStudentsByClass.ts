import { QueryFunction, useQuery } from '@tanstack/react-query';

import { Student } from '../../types/my/studentWithClassNames';
import * as studentApi from '../../services/studentService';

type StudentsKey = [key: string, deps: { className: string }];

const fetchStudents: QueryFunction<Student[], StudentsKey> = async ({
  queryKey,
}) => {
  const [, { className }] = queryKey;

  const { data } = await studentApi.getStudentsByClass(className);

  return data;
};

export const useStudentsByClass = (className: string) => {
  return useQuery(['studentsByClass', { className }], fetchStudents);
};
