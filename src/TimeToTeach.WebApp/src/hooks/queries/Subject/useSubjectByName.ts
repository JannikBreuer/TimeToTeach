import { QueryFunction, useQuery } from '@tanstack/react-query';

import * as subjectApi from '../../../services/subjectService';
import { Subject } from '../../../types/my/subject/subject';

type SubjectKey = [key: string, deps: { subjectName: string }];

const fetchSubject: QueryFunction<Subject, SubjectKey> = async ({
  queryKey,
}) => {
  const [, { subjectName }] = queryKey;

  const { data } = await subjectApi.getSubject(subjectName);

  return data;
};

export const useSubjectByName = (subjectName: string) => {
  return useQuery({
    queryKey: ['subjectByName', { subjectName }],
    queryFn: fetchSubject,
  });
};
