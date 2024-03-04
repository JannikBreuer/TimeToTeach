import { QueryFunction, useQuery } from '@tanstack/react-query';

import * as classApi from '../../../services/classService';
import { ClassDetail } from '../../../types/my/class/class';

type ClassKey = [key: string, deps: { className: string }];

const fetchClass: QueryFunction<ClassDetail, ClassKey> = async ({
  queryKey,
}) => {
  const [, { className }] = queryKey;

  const { data } = await classApi.getClass(className);

  return data;
};

export const useClassByName = (className: string) => {
  return useQuery({
    queryKey: ['classByName', { className }],
    queryFn: fetchClass,
  });
};
