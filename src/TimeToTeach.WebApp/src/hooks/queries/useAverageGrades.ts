import { QueryFunction, useQuery } from '@tanstack/react-query';
import { Dayjs } from 'dayjs';

import * as courseGradeEntryService from '../../services/courseGradeEntryService';
import { GradeType } from '../../types/my/gradeType';
import { CalculatedGrade } from '../../types/my/averageGrade';

export type UseAverageGradesProps = {
  subjectId: string;
  classId: string;
  type: GradeType;
  from: Dayjs;
  to: Dayjs;
};

type AverageGradesKey = [
  key: string,
  deps: {
    subjectId: string;
    classId: string;
    type: GradeType;
    from: string;
    to: string;
  },
];

const fetchAverageGrades: QueryFunction<
  CalculatedGrade[],
  AverageGradesKey
> = async ({ queryKey }) => {
  const [, { subjectId, classId, type, from, to }] = queryKey;

  const { data } = await courseGradeEntryService.getAverageGrades({
    subjectId,
    classId,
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
        subjectId: props.subjectId,
        classId: props.classId,
        type: props.type,
        from: props.from.formatDateOnly(),
        to: props.to.formatDateOnly(),
      },
    ],
    fetchAverageGrades,
  );
};
