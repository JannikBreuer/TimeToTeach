type GradeMap = {
  gradePoints: number;
  gradeWithSign: string;
};

export const gradeMapping: GradeMap[] = [
  {
    gradePoints: 15,
    gradeWithSign: '1+',
  },
  {
    gradePoints: 14,
    gradeWithSign: '1',
  },
  {
    gradePoints: 13,
    gradeWithSign: '1-',
  },
  {
    gradePoints: 12,
    gradeWithSign: '2+',
  },
  {
    gradePoints: 11,
    gradeWithSign: '2',
  },
  {
    gradePoints: 10,
    gradeWithSign: '2-',
  },
  {
    gradePoints: 9,
    gradeWithSign: '3+',
  },
  {
    gradePoints: 8,
    gradeWithSign: '3',
  },
  {
    gradePoints: 7,
    gradeWithSign: '3-',
  },
  {
    gradePoints: 6,
    gradeWithSign: '4+',
  },
  {
    gradePoints: 5,
    gradeWithSign: '4',
  },
  {
    gradePoints: 4,
    gradeWithSign: '4-',
  },
  {
    gradePoints: 3,
    gradeWithSign: '5+',
  },
  {
    gradePoints: 2,
    gradeWithSign: '5',
  },
  {
    gradePoints: 1,
    gradeWithSign: '5-',
  },
  {
    gradePoints: 0,
    gradeWithSign: '6',
  },
];

export function getGradePointsByGradeWithSign(gradeWithSign: string) {
  const gradePoints = gradeMapping.find(
    (x) => x.gradeWithSign == gradeWithSign,
  )?.gradePoints;

  if (gradePoints) {
    return gradePoints;
  }

  throw new Error(`Could not find the mapping for the grade ${gradeWithSign}.`);
}

export function getGradeWithSignByGradePoints(gradePoints: number) {
  const gradeWithSign = gradeMapping.find(
    (x) => x.gradePoints == gradePoints,
  )?.gradeWithSign;

  if (gradeWithSign) {
    return gradeWithSign;
  }

  throw new Error(
    `Could not find the mapping for the grade with the points ${gradePoints}.`,
  );
}
