import { QueryFunction, useQuery } from '@tanstack/react-query';

import { Student } from '../../../types/my/student/student';
import * as classApi from '../../../services/classService';

type StudentsKey = [key: string, deps: { className: string }];

const fetchStudents: QueryFunction<Student[], StudentsKey> = async ({
  queryKey,
}) => {
  const [, { className }] = queryKey;

  const { data } = await classApi.getStudentsFromClass(className);

  return data;
};

export const useStudentsByClass = (className: string) => {
  return useQuery({
    queryKey: ['studentsByClass', { className }],
    queryFn: fetchStudents,
  });
};
