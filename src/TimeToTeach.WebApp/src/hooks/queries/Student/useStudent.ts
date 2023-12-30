import { QueryFunction, useQuery } from '@tanstack/react-query';

import * as studentApi from '../../../services/studentService';
import { StudentWithClassNames } from '../../../types/my/student/studentWithClassNames';

const fetchStudent: QueryFunction<StudentWithClassNames[]> = async () => {
  const { data } = await studentApi.getStudentsWithClassNames();

  return data;
};

export const useStudent = (id: number) => {
  return useQuery(['student', { id }], fetchStudent);
};
