import { FunctionComponent } from 'react';

import { useDialog } from '../../../providers/DialogContext';
import { useUpdatePerformanceEntry } from '../../../hooks/mutation/Performance/useUpdatePerformanceEntry';
import { GradeType } from '../../../types/my/grade/gradeType';
import { Performance } from '../../../types/my/grade/performance';

import { CreateOrEditPerformanceEntry } from './CreateOrEditPerformanceEntryDialog';

type EditPerformanceEntryProps = {
  courseId: string;
  gradeType: GradeType;
  performance: Performance;
};

export const EditPerformanceEntryDialog: FunctionComponent<
  EditPerformanceEntryProps
> = ({ gradeType, courseId, performance }) => {
  const { closeDialog } = useDialog();

  const onSuccess = () => {
    closeDialog();
  };

  const {
    mutate: updatePerformanceEntry,
    isPending: isUpdatingPerformanceEntry,
  } = useUpdatePerformanceEntry({
    onSuccessCallback: onSuccess,
  });

  return (
    <CreateOrEditPerformanceEntry
      courseId={courseId}
      createdAtFilterDate={performance.createdAtFilterDate}
      dialogTitle="Update grade row"
      gradeType={gradeType}
      isLoading={isUpdatingPerformanceEntry}
      performanceDisplayName={performance.displayName}
      performanceId={performance.id}
      onClose={closeDialog}
      onSubmitPerformance={updatePerformanceEntry}
    />
  );
};
