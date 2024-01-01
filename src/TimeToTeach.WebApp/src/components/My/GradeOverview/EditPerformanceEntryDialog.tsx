import { FunctionComponent } from 'react';

import { useDialog } from '../../../providers/DialogContext';
import { useUpdatePerformanceEntry } from '../../../hooks/mutation/Performance/useUpdatePerformanceEntry';
import { GradeType } from '../../../types/my/grade/gradeType';
import { usePerformancesByGradeType } from '../../../hooks/queries/Performance/usePerformancesByGradeType';

import { CreateOrEditPerformanceEntry } from './CreateOrEditPerformanceEntryDialog';

type EditPerformanceEntryProps = {
  courseId: string;
  gradeType: GradeType;
  performanceId: string;
};

export const EditPerformanceEntryDialog: FunctionComponent<
  EditPerformanceEntryProps
> = ({ gradeType, courseId, performanceId }) => {
  const { closeDialog } = useDialog();

  const {
    isError: isErrorLoadingPerformances,
    isLoading: isLoadingPerformances,
    data: performances,
  } = usePerformancesByGradeType({ courseId, type: gradeType });

  const editPerformanceEntry = performances?.filter(
    (x) => x.id === performanceId,
  )[0];

  const onSuccess = () => {
    closeDialog();
  };

  const {
    mutate: updatePerformanceEntry,
    isLoading: isUpdatingPerformanceEntry,
  } = useUpdatePerformanceEntry({
    onSuccessCallback: onSuccess,
  });

  return (
    <CreateOrEditPerformanceEntry
      courseId={courseId}
      createdAtFilterDate={editPerformanceEntry?.createdAtFilterDate}
      dialogTitle="Update grade row"
      gradeType={gradeType}
      isLoading={isUpdatingPerformanceEntry || isLoadingPerformances}
      performanceDisplayName={editPerformanceEntry?.displayName}
      performanceId={performanceId}
      onClose={closeDialog}
      onSubmitPerformance={updatePerformanceEntry}
    />
  );
};
