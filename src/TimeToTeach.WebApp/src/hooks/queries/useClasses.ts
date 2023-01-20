import { QueryFunction, useQuery } from '@tanstack/react-query';

import * as classesApi from '../../services/classService';
import { ClassDetail } from '../../types/my/class';

type ClassesKey = [key: string, deps: { subjectName: string }];

const fetchClasses: QueryFunction<ClassDetail[], ClassesKey> = async ({
  queryKey,
}) => {
  const [, { subjectName }] = queryKey;

  const { data } = await classesApi.getClasses(subjectName);

  return data;
};

export const useClasses = (subjectName: string) => {
  return useQuery(['classes', { subjectName }], fetchClasses);
};
