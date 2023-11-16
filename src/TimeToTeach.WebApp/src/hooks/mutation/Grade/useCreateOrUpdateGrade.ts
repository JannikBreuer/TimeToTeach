import { useMutation, useQueryClient } from '@tanstack/react-query';

import { GradeType } from '../../../types/my/grade/gradeType';
import * as gradeApi from '../../../services/gradeService';
import { Grade } from '../../../types/my/grade/grade';
import { CourseGradeEntry } from '../../../types/my/grade/courseGradeEntry';

export type CreateGradeProps = {
  relatedCourseId: string;
  gradeType: GradeType;
  gradePoints: number;
  relatedStudentId: string;
  relatedCourseGradeEntryId: string;
  comment: string;
};

const createOrUpdateGrade = async (createGradeRequest: CreateGradeProps) => {
  return (await gradeApi.createOrUpdateGrade(createGradeRequest)).data;
};

export const useCreateOrUpdateGrade = () => {
  const queryClient = useQueryClient();

  return useMutation<Grade, string, CreateGradeProps>({
    mutationFn: createOrUpdateGrade,
    onSuccess: (newGrade, request) => {
      queryClient.invalidateQueries({
        queryKey: [
          'averageGrades',
          {
            courseId: request.relatedCourseId,
            type: request.gradeType,
          },
        ],
      });
      queryClient.invalidateQueries({
        queryKey: [
          'gradeSummaries',
          {
            courseId: request.relatedCourseId,
          },
        ],
      });

      queryClient.setQueryData<CourseGradeEntry[]>(
        [
          'courseGradeEntries',
          {
            courseId: request.relatedCourseId,
            type: request.gradeType,
          },
        ],
        (oldData) => {
          if (!oldData) {
            return;
          }

          const courseGradeEntryToUpdate = oldData.filter(
            (x) => x.id == newGrade.relatedCourseGradeEntryId,
          )[0];

          // https://github.com/TanStack/query/issues/1535
          const updatedCourseGradeEntry = {
            ...courseGradeEntryToUpdate,
            grades: [
              ...courseGradeEntryToUpdate.grades.filter(
                (x) => x.id != newGrade.id,
              ),
              newGrade,
            ],
          };

          const newData = [
            ...oldData.filter(
              (x) => x.id != newGrade.relatedCourseGradeEntryId,
            ),
            updatedCourseGradeEntry,
          ].sort((a, b) => (a.createdAt.isAfter(b.createdAt) ? 1 : -1));

          return newData;
        },
      );
    },
  });
};
