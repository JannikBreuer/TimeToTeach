import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as courseGradeEntryService from '../../../services/courseGradeEntryService';
import { CourseGradeEntry } from '../../../types/my/grade/courseGradeEntry';

import { CreateOrUpdateCourseGradeEntryProps } from './createOrUpdateCourseGradeEntryDto';

const createCourseGradeEntry = async (
  props: CreateOrUpdateCourseGradeEntryProps,
) => {
  return (
    await courseGradeEntryService.createCourseGradeEntry(
      props.courseId,
      props.displayName,
      props.type,
      props.createdAtFilterDate,
    )
  ).data;
};

type useCreateGradeEntryProps = {
  onSuccessCallback?: () => void;
};

export const useCreateGradeEntry = (props?: useCreateGradeEntryProps) => {
  const queryClient = useQueryClient();

  return useMutation<
    CourseGradeEntry,
    string,
    CreateOrUpdateCourseGradeEntryProps
  >({
    mutationFn: createCourseGradeEntry,
    onSuccess: (newCourseGradeEntry, request) => {
      if (props?.onSuccessCallback) {
        props.onSuccessCallback();
      }

      queryClient.setQueryData<CourseGradeEntry[]>(
        [
          'courseGradeEntries',
          {
            courseId: request.courseId,
            type: request.type,
          },
        ],
        (oldData) => {
          if (!oldData) {
            return;
          }

          return [...oldData, newCourseGradeEntry];
        },
      );
    },
  });
};
