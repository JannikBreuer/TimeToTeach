import {
  QueryClient,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import * as classApi from '../../services/classService';
import { ClassOverview } from '../../types/my/class';
import { Subject } from '../../types/my/subject';

export type CreateClassRequest = {
  name: string;
  subjectName: string;
};

const createClass = async (args: CreateClassRequest) => {
  return await (
    await classApi.createClass(args)
  ).data;
};

export const useCreateClass = () => {
  const queryClient = useQueryClient();

  useMutation<ClassOverview, string, CreateClassRequest>({
    mutationFn: createClass,
    onSuccess: (newClass) => {
      queryClient.setQueryData<ClassOverview[]>(['classes'], (old) => old ? [...old, newClass] : [newClass]);
      queryClient.invalidateQueries({ queryKey: ['subjects'] });
    },
  });
};
