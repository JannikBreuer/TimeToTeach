import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as classApi from '../../../services/classService';
import { ClassDetail } from '../../../types/my/class/class';
import { GradeWeight } from '../../../types/my/grade/gradeWeight';
import { ClassWithStudents } from '../../../types/my/class/classWithStudents';

export type CreateClassProps = {
  name: string;
  subjectNames: string[];
  gradeWeights: GradeWeight[];
  studentIds: string[];
};

type useCreateClassProps = {
  onSuccessCallback?: () => void;
};

const createClass = async (props: CreateClassProps) => {
  return (await classApi.createClass(props)).data;
};

export const useCreateClass = (props?: useCreateClassProps) => {
  const queryClient = useQueryClient();

  return useMutation<ClassWithStudents, string, CreateClassProps>({
    mutationFn: createClass,
    onSuccess: (newClass) => {
      const newClassDetail: ClassDetail = {
        name: newClass.name,
        createdAt: newClass.createdAt,
        id: newClass.id,
        gradeWeights: newClass.gradeWeights,
      };

      if (props?.onSuccessCallback) {
        props.onSuccessCallback();
      }

      queryClient.setQueryData<ClassDetail[]>(['classes'], (oldData) => {
        if (!oldData) {
          return;
        }

        return [...oldData, newClassDetail];
      });
    },
  });
};
