import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as classApi from '../../../services/classService';
import { ClassDetail } from '../../../types/my/class';
import { GradeWeighting } from '../../../types/my/gradeWeighting';
import { ClassWithStudents } from '../../../types/my/classWithStudents';

export type CreateClassProps = {
  name: string;
  subjectName: string;
  gradeWeightings: GradeWeighting[];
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
    onSuccess: (newClass, request) => {
      const newClassDetail: ClassDetail = {
        name: newClass.name,
        createdAt: newClass.createdAt,
        id: newClass.id,
        gradeWeightings: newClass.gradeWeightings,
      };

      if (props?.onSuccessCallback) {
        props.onSuccessCallback();
      }

      queryClient.setQueryData<ClassDetail[]>(
        ['classesBySubject', { subjectName: request.subjectName }],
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
