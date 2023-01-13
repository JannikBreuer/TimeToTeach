import { useMutation } from '@tanstack/react-query';

import * as subjectApi from '../../services/subjectService';

type DeleteSubjectArgs = {
  subjectName: string;
};

const deleteSubject = async (args: DeleteSubjectArgs) => {
  await subjectApi.deleteSubject(args.subjectName);
};

export const useDeleteSubject = () =>
  useMutation<unknown, unknown, DeleteSubjectArgs>(deleteSubject);
