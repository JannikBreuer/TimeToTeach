import { useMutation, useQueryClient } from '@tanstack/react-query';

import { GradeType } from '../../../types/my/gradeType';
import * as gradeApi from '../../../services/gradeService';
import { Grade } from '../../../types/my/grade';
import { CourseGradeEntry } from '../../../types/my/courseGradeEntry';

export type CreateGradeProps = {
  relatedClassId: string;
  relatedSubjectId: string;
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
      queryClient.setQueryData<CourseGradeEntry[]>(
        [
          'courseGradeEntries',
          {
            subjectId: request.relatedSubjectId,
            classId: request.relatedClassId,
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

          return [
            ...oldData.filter(
              (x) => x.id != newGrade.relatedCourseGradeEntryId,
            ),
            updatedCourseGradeEntry,
          ];
        },
      );
    },
  });
};
