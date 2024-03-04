import { FunctionComponent } from 'react';
import { useForm } from 'react-hook-form';

import { useDialog } from '../../../../providers/DialogContext';
import { SimpleFormDialog } from '../../../Common/Dialog/SimpleFormDialog';
import { useDeleteCourse } from '../../../../hooks/mutation/Course/useDeleteCourse';
import { Course } from '../../../../types/my/course/course';

type DeleteCourseProps = {
  course: Course;
};

export const DeleteCourseDialog: FunctionComponent<DeleteCourseProps> = ({
  course,
}) => {
  const { closeDialog } = useDialog();
  const { handleSubmit } = useForm();

  const onSuccess = () => {
    closeDialog();
  };

  const { mutate: deleteCourse, isPending } = useDeleteCourse({
    onSuccessCallback: onSuccess,
  });

  const onSubmit = handleSubmit(() => {
    deleteCourse({ courseId: course.id });
  });

  return (
    <SimpleFormDialog
      dialogContentText={`Are you sure you want to remove the class '${course.class.name}' from the subject '${course.subject.name}'?`}
      dialogTitle="Remove class from subject"
      isLoading={isPending}
      onClose={closeDialog}
      onSubmit={onSubmit}
    />
  );
};
