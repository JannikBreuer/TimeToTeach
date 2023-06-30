import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Dayjs } from 'dayjs';

import * as courseGradeEntryService from '../../../services/courseGradeEntryService';
import { CourseGradeEntry } from '../../../types/my/courseGradeEntry';
import { GradeType } from '../../../types/my/gradeType';

export type CreateCourseGradeEntryProps = {
  subjectId: string;
  classId: string;
  displayName: string;
  type: GradeType;
  createdAt: Dayjs;
};

const createCourseGradeEntry = async (props: CreateCourseGradeEntryProps) => {
  return (await courseGradeEntryService.createCourseGradeEntry(props)).data;
};

type useCreateGradeEntryProps = {
  onSuccessCallback?: () => void;
};

export const useCreateGradeEntry = (props?: useCreateGradeEntryProps) => {
  const queryClient = useQueryClient();

  return useMutation<CourseGradeEntry, string, CreateCourseGradeEntryProps>({
    mutationFn: createCourseGradeEntry,
    onSuccess: (newCourseGradeEntry, request) => {
      if (props?.onSuccessCallback) {
        props.onSuccessCallback();
      }

      queryClient.setQueryData<CourseGradeEntry[]>(
        [
          'courseGradeEntries',
          {
            classId: request.classId,
            subjectId: request.subjectId,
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
