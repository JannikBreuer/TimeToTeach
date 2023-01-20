import { useMutation } from '@tanstack/react-query';

import * as subjectApi from '../../services/subjectService';

type DeleteSubjectProps = {
  subjectName: string;
};

const deleteSubject = async (props: DeleteSubjectProps) => {
  await subjectApi.deleteSubject(props.subjectName);
};

export const useDeleteSubject = () =>
  useMutation<unknown, unknown, DeleteSubjectProps>(deleteSubject);
