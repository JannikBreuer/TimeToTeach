import { useMutation } from '@tanstack/react-query';

import * as subjectApi from '../../services/subjectService';
import { Subject } from '../../types/my/subject';

type CreateSubjectProps = {
  subjectName: string;
};

const createSubject = async (props: CreateSubjectProps) => {
  return await (
    await subjectApi.createSubject(props.subjectName)
  ).data;
};

export const useCreateSubject = () =>
  useMutation<Subject, string, CreateSubjectProps>(createSubject);
