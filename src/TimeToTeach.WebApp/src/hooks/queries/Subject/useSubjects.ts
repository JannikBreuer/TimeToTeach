import { QueryFunction, useQuery } from '@tanstack/react-query';

import * as subjectApi from '../../../services/subjectService';
import { Subject } from '../../../types/my/subject/subject';

const fetchSubjects: QueryFunction<Subject[]> = async () => {
  const { data } = await subjectApi.getSubjects();

  return data;
};

export const useSubjects = () => {
  return useQuery({ queryKey: ['subjects'], queryFn: fetchSubjects });
};
