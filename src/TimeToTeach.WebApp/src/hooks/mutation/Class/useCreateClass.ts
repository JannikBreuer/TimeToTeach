import { request } from 'http';

import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as classApi from '../../../services/classService';
import { ClassDetail } from '../../../types/my/class/class';
import { GradeWeight } from '../../../types/my/grade/gradeWeight';
import { ClassWithStudents } from '../../../types/my/class/classWithStudents';
import { StudentWithClassNames } from '../../../types/my/student/studentWithClassNames';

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

      queryClient.setQueryData<StudentWithClassNames[]>(
        ['students'],
        (oldData) => {
          if (!oldData) {
            return;
          }

          const studentIds = newClass.students.map((x) => x.id);

          return [
            ...oldData.filter((x) => !studentIds.includes(x.id)),
            ...newClass.students,
          ];
        },
      );

      queryClient.invalidateQueries({ queryKey: ['courses'] });
    },
  });
};
