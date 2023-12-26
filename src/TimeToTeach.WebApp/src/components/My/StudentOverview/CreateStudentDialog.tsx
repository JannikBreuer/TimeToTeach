import { FunctionComponent, useState } from 'react';

import { useDialog } from '../../../providers/DialogContext';
import {
  NOTIFICATION_TYPE,
  useNotification,
} from '../../../providers/NotificationContext';
import { StudentWithClassNames } from '../../../types/my/student/studentWithClassNames';
import { CreateOrUpdateStudent } from '../../../types/my/student/createOrUpdateStudent';
import { useCreateStudent } from '../../../hooks/mutation/Student/useCreateStudent';
import { ClassGeneralInfo } from '../../../types/my/class/classGeneralInfo';

import { CreateEditStudentDialog } from './CreateEditStudentDialog';

type CreateStudentDialogProps = {
  existingClasses: ClassGeneralInfo[];
  existingStudents: StudentWithClassNames[];
};

export const CreateStudentDialog: FunctionComponent<
  CreateStudentDialogProps
> = ({ existingClasses, existingStudents }) => {
  const { closeDialog } = useDialog();
  const { createNotification } = useNotification();

  const [displayedValidationErrorMessage, setDisplayedValidationErrorMessage] =
    useState<string>();

  const onSuccess = () => {
    createNotification(
      'Successfully created the student!',
      NOTIFICATION_TYPE.SUCCESS,
    );
    closeDialog();
  };

  const { mutate: createStudent, isLoading } = useCreateStudent({
    onSuccessCallback: onSuccess,
  });

  const onSubmit = (data: CreateOrUpdateStudent) => {
    if (
      existingStudents.filter(
        (x) => x.firstName == data.firstName && x.lastName == data.lastName,
      ).length > 0
    ) {
      setDisplayedValidationErrorMessage(
        'A student with the same first name and last name already exists.',
      );

      return;
    }

    createStudent(data);
  };

  return (
    <CreateEditStudentDialog
      dialogTitle="Create Student"
      displayedValidationErrorMessage={displayedValidationErrorMessage}
      existingClasses={existingClasses}
      isLoading={isLoading}
      onClose={closeDialog}
      onSubmitStudent={onSubmit}
    />
  );
};
