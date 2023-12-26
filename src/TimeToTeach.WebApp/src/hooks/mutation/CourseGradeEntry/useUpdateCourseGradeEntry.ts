import { useMutation, useQueryClient } from '@tanstack/react-query';

import * as courseGradeEntryService from '../../../services/courseGradeEntryService';
import { CourseGradeEntry } from '../../../types/my/grade/courseGradeEntry';

import { CreateOrUpdateCourseGradeEntryProps } from './createOrUpdateCourseGradeEntryDto';

const updateCourseGradeEntry = async (
  props: CreateOrUpdateCourseGradeEntryProps,
) => {
  if (!props.courseGradeEntryId) {
    throw new Error(
      'CourseGradEntryId cannot be null or empty if you want to edit a course grade entry.',
    );
  }

  return (
    await courseGradeEntryService.updateCourseGradeEntry(
      props.courseId,
      props.displayName,
      props.createdAtFilterDate,
      props.courseGradeEntryId,
    )
  ).data;
};

type useEditGradeEntryProps = {
  onSuccessCallback?: () => void;
};

export const useUpdateCourseGradeEntry = (props?: useEditGradeEntryProps) => {
  const queryClient = useQueryClient();

  return useMutation<
    CourseGradeEntry,
    string,
    CreateOrUpdateCourseGradeEntryProps
  >({
    mutationFn: updateCourseGradeEntry,
    onSuccess: (updatedCourseGradeEntry, request) => {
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

          return [
            ...oldData.filter((x) => x.id != updatedCourseGradeEntry.id),
            updatedCourseGradeEntry,
          ];
        },
      );
    },
  });
};
