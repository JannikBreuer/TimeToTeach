import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as subjectApi from '../../../services/subjectService';
import { ClassDetail } from '../../../types/my/class';

export type RemoveClassFromSubjectProps = {
  className: string;
  subjectname: string;
};

const removeClass = async (request: RemoveClassFromSubjectProps) => {
  return await (
    await subjectApi.removeClassFromSubject(request)
  ).data;
};

type UseRemoveClassFromSubjectProps = {
  onSuccessCallback?: () => void;
};

export const useRemoveClassFromSubject = (
  props?: UseRemoveClassFromSubjectProps,
) => {
  const queryClient = useQueryClient();

  return useMutation<unknown, unknown, RemoveClassFromSubjectProps>({
    mutationFn: removeClass,
    onSuccess: (_, request) => {
      if (props?.onSuccessCallback) {
        props.onSuccessCallback();
      }

      queryClient.setQueryData<ClassDetail[]>(
        ['classesBySubject', { subjectName: request.subjectname }],
        (oldData) => {
          if (!oldData) {
            return;
          }

          return oldData.filter((x) => x.name !== request.className);
        },
      );
    },
  });
};
