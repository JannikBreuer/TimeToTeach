import { UseFormWatch } from 'react-hook-form';

import { CreateOrEditClassFormProps } from '../components/My/SubjectAndClassOverview/CreateOrEditClassFormProps';

export function validateGradeWeights(
  watch: UseFormWatch<CreateOrEditClassFormProps>,
): boolean {
  const gradeWeights = watch('weights');

  if (
    gradeWeights.reduce((accumulation, current) => {
      return accumulation + current;
    }, 0) !== 1.0
  ) {
    return false;
  }

  return true;
}
