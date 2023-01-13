import { useMutation } from '@tanstack/react-query';

import * as subjectApi from '../../services/subjectService';
import { Subject } from '../../types/my/subject';

type CreateSubjectArgs = {
  subjectName: string;
};

const createSubject = async (args: CreateSubjectArgs) => {
  return await (
    await subjectApi.createSubject(args.subjectName)
  ).data;
};

export const useCreateSubject = () =>
  useMutation<Subject, string, CreateSubjectArgs>(createSubject);
