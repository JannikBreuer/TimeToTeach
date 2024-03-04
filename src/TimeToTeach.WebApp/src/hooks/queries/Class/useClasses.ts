import { QueryFunction, useQuery } from '@tanstack/react-query';

import * as classApi from '../../../services/classService';
import { ClassDetail } from '../../../types/my/class/class';

const fetchClasses: QueryFunction<ClassDetail[]> = async () => {
  const { data } = await classApi.getClasses();

  return data;
};

// Returns all exisiting classes for a teacher.
export const useClasses = () => {
  return useQuery({ queryKey: ['classes'], queryFn: fetchClasses });
};
