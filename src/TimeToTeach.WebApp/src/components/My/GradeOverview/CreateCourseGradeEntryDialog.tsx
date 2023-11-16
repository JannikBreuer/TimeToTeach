import { FunctionComponent } from 'react';

import { useCreateGradeEntry } from '../../../hooks/mutation/CourseGradeEntry/useCreateCourseGradeEntry';
import { useDialog } from '../../../providers/DialogContext';
import { GradeType } from '../../../types/my/grade/gradeType';

import { CreateOrEditCourseGradeEntry } from './CreateOrEditCourseGradeEntryDialog';

type CreateCourseGradeEntryDialogProps = {
  courseId: string;
  gradeType: GradeType;
};

export const CreateCourseGradeEntryDialog: FunctionComponent<
  CreateCourseGradeEntryDialogProps
> = ({ courseId, gradeType }) => {
  const { closeDialog } = useDialog();

  const onSuccess = () => {
    closeDialog();
  };

  const { mutate: createCourseGradeEntry, isLoading } = useCreateGradeEntry({
    onSuccessCallback: onSuccess,
  });

  return (
    <CreateOrEditCourseGradeEntry
      courseId={courseId}
      dialogTitle="Create new grade row"
      gradeType={gradeType}
      isLoading={isLoading}
      onClose={closeDialog}
      onSubmitCourseGradeEntry={createCourseGradeEntry}
    />
  );
};
