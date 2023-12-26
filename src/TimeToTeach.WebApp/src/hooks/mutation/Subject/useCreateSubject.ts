import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as subjectApi from '../../../services/subjectService';
import { Subject } from '../../../types/my/subject/subject';

export type CreateSubjectProps = {
  name: string;
};

const createSubject = async (props: CreateSubjectProps) => {
  return (await subjectApi.createSubject(props.name)).data;
};

type useCreateSubjectProps = {
  onSuccessCallback?: () => void;
};

export const useCreateSubject = (props?: useCreateSubjectProps) => {
  const queryClient = useQueryClient();

  return useMutation<Subject, string, CreateSubjectProps>({
    mutationFn: createSubject,
    onSuccess: (newSubject) => {
      if (props?.onSuccessCallback) {
        props.onSuccessCallback();
      }

      queryClient.setQueryData<Subject[]>(['subjects'], (oldData) => {
        if (!oldData) {
          return;
        }

        return [...oldData, newSubject];
      });
    },
  });
};
