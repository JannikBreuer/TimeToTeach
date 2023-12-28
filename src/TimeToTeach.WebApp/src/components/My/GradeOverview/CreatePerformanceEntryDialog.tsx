import { FunctionComponent } from 'react';

import { useCreatePerformanceEntry } from '../../../hooks/mutation/Performance/useCreatePerformanceEntry';
import { useDialog } from '../../../providers/DialogContext';
import { GradeType } from '../../../types/my/grade/gradeType';

import { CreateOrEditPerformanceEntry } from './CreateOrEditPerformanceEntryDialog';

type CreatePerformanceDialogProps = {
  courseId: string;
  gradeType: GradeType;
};

export const CreatePerformanceEntryDialog: FunctionComponent<
  CreatePerformanceDialogProps
> = ({ courseId, gradeType }) => {
  const { closeDialog } = useDialog();

  const onSuccess = () => {
    closeDialog();
  };

  const { mutate: createPerformanceEntry, isLoading } =
    useCreatePerformanceEntry({
      onSuccessCallback: onSuccess,
    });

  return (
    <CreateOrEditPerformanceEntry
      courseId={courseId}
      dialogTitle="Create new grade row"
      gradeType={gradeType}
      isLoading={isLoading}
      onClose={closeDialog}
      onSubmitPerformance={createPerformanceEntry}
    />
  );
};
