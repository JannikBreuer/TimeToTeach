import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as classApi from '../../../services/classService';
import { ClassDetail } from '../../../types/my/class';

export type CreateClassProps = {
  name: string;
  subjectName: string;
};

export type CreateClassResponse = {
  name: string;
  relatedSubjectName: string;
  createdAt: string;
  id: string;
};

type useCreateClassProps = {
  onSuccessCallback?: () => void;
};

const createClass = async (props: CreateClassProps) => {
  return (await classApi.createClass(props)).data;
};

export const useCreateClass = (props?: useCreateClassProps) => {
  const queryClient = useQueryClient();

  return useMutation<CreateClassResponse, string, CreateClassProps>({
    mutationFn: createClass,
    onSuccess: (newClass) => {
      const newClassDetail: ClassDetail = {
        name: newClass.name,
        createdAt: newClass.createdAt,
        id: newClass.id,
      };

      if (props?.onSuccessCallback) {
        props.onSuccessCallback();
      }

      queryClient.setQueryData<ClassDetail[]>(
        ['classesBySubject', { subjectName: newClass.relatedSubjectName }],
        (oldData) => {
          if (!oldData) {
            return;
          }

          return [...oldData, newClassDetail];
        },
      );

      queryClient.setQueryData<ClassDetail[]>(['classes'], (oldData) => {
        if (!oldData) {
          return;
        }

        return [...oldData, newClassDetail];
      });
    },
  });
};
