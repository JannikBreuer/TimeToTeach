import {
  QueryClient,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import * as classApi from '../../services/classService';
import { ClassOverview } from '../../types/my/class';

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
    onSuccess: (data) => {
      queryClient.setQueriesData(['classes'], (oldData) => oldData ? {
        ...oldData, 
      });
    },
  });
};
