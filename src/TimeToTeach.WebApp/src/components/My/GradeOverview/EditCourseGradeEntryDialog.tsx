import { FunctionComponent } from 'react';

import { CourseGradeEntry } from '../../../types/my/courseGradeEntry';
import { useDialog } from '../../../providers/DialogContext';
import { useUpdateCourseGradeEntry } from '../../../hooks/mutation/CourseGradeEntry/useUpdateCourseGradeEntry';
import { GradeType } from '../../../types/my/gradeType';
import { useCourseGradeEntries } from '../../../hooks/queries/CourseGradeEntry/useCourseGradeEntries';

import { CreateOrEditCourseGradeEntry } from './CreateOrEditCourseGradeEntryDialog';

type EditCourseGradeEntryProps = {
  courseId: string;
  gradeType: GradeType;
  courseGradeEntryId: string;
};

export const EditCourseGradeEntryDialog: FunctionComponent<
  EditCourseGradeEntryProps
> = ({ gradeType, courseId, courseGradeEntryId }) => {
  const { closeDialog } = useDialog();

  const {
    isError: isErrorLoadingCourseGradeEntries,
    isLoading: isLoadingCourseGradeEntries,
    data: courseGradeEntries,
  } = useCourseGradeEntries({ courseId, type: gradeType });

  const editCourseGradeEntry = courseGradeEntries?.filter(
    (x) => x.id === courseGradeEntryId,
  )[0];

  const onSuccess = () => {
    closeDialog();
  };

  const {
    mutate: updateCourseGradeEntry,
    isLoading: isUpdatingCourseGradeEntry,
  } = useUpdateCourseGradeEntry({
    onSuccessCallback: onSuccess,
  });

  return (
    <CreateOrEditCourseGradeEntry
      courseGradeEntryDisplayName={editCourseGradeEntry?.displayName}
      courseGradeEntryId={courseGradeEntryId}
      courseId={courseId}
      createdAtFilterDate={editCourseGradeEntry?.createdAtFilterDate}
      dialogTitle="Update grade row"
      gradeType={gradeType}
      isLoading={isUpdatingCourseGradeEntry || isLoadingCourseGradeEntries}
      onClose={closeDialog}
      onSubmitCourseGradeEntry={updateCourseGradeEntry}
    />
  );
};
