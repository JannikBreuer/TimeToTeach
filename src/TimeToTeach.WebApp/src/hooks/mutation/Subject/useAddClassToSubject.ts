import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as subjectApi from '../../../services/subjectService';
import { ClassDetail } from '../../../types/my/class';
import { SubjectWithClasses } from '../../../types/my/subjectWithClasses';

export type AddClassToSubjectProps = {
  classNames: string[];
  subjectName: string;
};

const addClassToSubject = async (props: AddClassToSubjectProps) => {
  return (await subjectApi.addClassToSubject(props)).data;
};

type useAddClassToSubject = {
  onSuccessCallback?: () => void;
};

export const useAddClassesToSubject = (props?: useAddClassToSubject) => {
  const queryClient = useQueryClient();

  return useMutation<SubjectWithClasses, string, AddClassToSubjectProps>({
    mutationFn: addClassToSubject,
    onSuccess: (subjectWithClasses) => {
      if (props?.onSuccessCallback) {
        props.onSuccessCallback();
      }

      queryClient.setQueryData<ClassDetail[]>(
        ['classesBySubject', { subjectName: subjectWithClasses.name }],
        () => {
          return subjectWithClasses.classes;
        },
      );
    },
  });
};
