import { useMutation } from '@tanstack/react-query';

import * as classApi from '../../services/classService';

export type DeleteClassArgs = {
  name: string;
  subjectName: string;
};

const deleteClass = async (args: DeleteClassArgs) => {
  return await (
    await classApi.deleteClass(args)
  ).data;
};

export const useDeleteClass = () =>
  useMutation<unknown, unknown, DeleteClassArgs>(deleteClass);
