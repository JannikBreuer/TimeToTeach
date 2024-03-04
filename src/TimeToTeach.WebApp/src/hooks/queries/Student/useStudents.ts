import { QueryFunction, useQuery } from '@tanstack/react-query';

import * as studentApi from '../../../services/studentService';
import { StudentWithClassNames } from '../../../types/my/student/studentWithClassNames';

const fetchStudents: QueryFunction<StudentWithClassNames[]> = async () => {
  const { data } = await studentApi.getStudentsWithClassNames();

  return data;
};

export const useStudents = () => {
  return useQuery({ queryKey: ['students'], queryFn: fetchStudents });
};
