type GradeWeightValidationResult = {
  errorMessage?: string | null;
  isValid: boolean;
};

export function validateGradeWeights(
  gradeWeights: number[],
): GradeWeightValidationResult {
  if (
    gradeWeights.reduce((accumulation, current) => {
      return accumulation + current;
    }, 0) !== 1.0
  ) {
    return {
      errorMessage: 'The total percentage must be 100%',
      isValid: false,
    };
  }

  return { isValid: true };
}
