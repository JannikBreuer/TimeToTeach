import { QueryFunction, useQuery } from '@tanstack/react-query';

import * as studentApi from '../../services/studentService';
import { Student } from '../../types/my/student';

const fetchStudents: QueryFunction<Student[]> = async () => {
  const { data } = await studentApi.getStudents();

  return data;
};

export const useStudents = () => {
  return useQuery(['students'], fetchStudents);
};
