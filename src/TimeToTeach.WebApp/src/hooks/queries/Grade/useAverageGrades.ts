import { QueryFunction, useQuery } from '@tanstack/react-query';
import { Dayjs } from 'dayjs';

import * as courseGradeEntryService from '../../../services/courseGradeEntryService';
import { GradeType } from '../../../types/my/grade/gradeType';
import { CalculatedGrade } from '../../../types/my/grade/averageGrade';

export type UseAverageGradesProps = {
  courseId: string;
  type: GradeType;
  from: Dayjs;
  to: Dayjs;
};

type AverageGradesKey = [
  key: string,
  deps: {
    courseId: string;
    type: GradeType;
    from: string;
    to: string;
  },
];

const fetchAverageGrades: QueryFunction<
  CalculatedGrade[],
  AverageGradesKey
> = async ({ queryKey }) => {
  const [, { courseId, type, from, to }] = queryKey;

  const { data } = await courseGradeEntryService.getAverageGrades({
    courseId,
    type,
    from,
    to,
  });

  return data;
};

export const useAverageGrades = (props: UseAverageGradesProps) => {
  return useQuery(
    [
      'averageGrades',
      {
        courseId: props.courseId,
        type: props.type,
        from: props.from.formatDateOnly(),
        to: props.to.formatDateOnly(),
      },
    ],
    fetchAverageGrades,
  );
};
