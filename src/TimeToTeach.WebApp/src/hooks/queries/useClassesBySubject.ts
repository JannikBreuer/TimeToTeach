import { QueryFunction, useQuery } from '@tanstack/react-query';

import * as subjectApi from '../../services/subjectService';
import { ClassDetail } from '../../types/my/class';

type ClassesKey = [key: string, deps: { subjectName: string }];

const fetchClasses: QueryFunction<ClassDetail[], ClassesKey> = async ({
  queryKey,
}) => {
  const [, { subjectName }] = queryKey;

  const { data } = await subjectApi.getClassesFromSubject(subjectName);

  return data;
};

// Returns all classes form a subject.
export const useClassesBySubject = (subjectName: string) => {
  return useQuery(['classesBySubject', { subjectName }], fetchClasses);
};
