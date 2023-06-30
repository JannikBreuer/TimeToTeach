import { QueryFunction, useQuery } from '@tanstack/react-query';

import * as courseGradeEntryService from '../../services/courseGradeEntryService';
import { CalculatedGrade } from '../../types/my/averageGrade';

export type UseEndGradesProps = {
  subjectId: string;
  classId: string;
  from: Date;
  to: Date;
};

type EndGradesKey = [
  key: string,
  deps: {
    subjectId: string;
    classId: string;
    from: Date;
    to: Date;
  },
];

const fetchEndGrades: QueryFunction<CalculatedGrade[], EndGradesKey> = async ({
  queryKey,
}) => {
  const [, { subjectId, classId, from, to }] = queryKey;

  const { data } = await courseGradeEntryService.getEndGrades({
    subjectId,
    classId,
    from,
    to,
  });

  return data;
};

export const useEndGrades = (props: UseEndGradesProps) => {
  return useQuery(
    [
      'endGrades',
      {
        subjectId: props.subjectId,
        classId: props.classId,
        from: props.from,
        to: props.to,
      },
    ],
    fetchEndGrades,
  );
};
