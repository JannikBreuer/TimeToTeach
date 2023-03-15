import { FunctionComponent, useState } from 'react';

import { useDialog } from '../../../providers/DialogContext';
import {
  NOTIFICATION_TYPE,
  useNotification,
} from '../../../providers/NotificationContext';
import { Student } from '../../../types/my/student';
import { CreateOrUpdateStudent } from '../../../types/my/createOrUpdateStudent';
import { useCreateStudent } from '../../../hooks/mutation/useCreateStudent';
import { useUpdateClass } from '../../../hooks/mutation/useUpdateClass';
import { useUpdateStudent } from '../../../hooks/mutation/useUpdateStudent';

import { CreateEditStudentDialog } from './CreateEditStudentDialog';

type CreateStudentDialogProps = {
  existingClassNames: string[];
  existingStudents: Student[];
  currentEditStudent: Student;
};

export const EditStudentDialog: FunctionComponent<CreateStudentDialogProps> = ({
  existingClassNames,
  existingStudents,
  currentEditStudent,
}) => {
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

  const { mutate: updateStudent, isLoading } = useUpdateStudent({
    onSuccessCallback: onSuccess,
  });

  const onSubmit = (data: CreateOrUpdateStudent) => {
    if (
      existingStudents
        .filter((s) => s.id !== currentEditStudent.id)
        .filter(
          (x) => x.firstName == data.firstName && x.lastName == data.lastName,
        ).length > 0
    ) {
      setDisplayedValidationErrorMessage(
        'A student with the same first name and last name already exists.',
      );

      return;
    }

    if (!data.id) {
      throw Error("The id of the student is empty. That shoudn't be possible.");
    }

    updateStudent({
      id: data.id,
      firstName: data.firstName,
      lastName: data.lastName,
      relatedClassNames: data.classes,
    });
  };

  const selectedClassOptions = currentEditStudent.classes
    ? existingClassNames
        .filter((c) => currentEditStudent.classes.includes(c))
        .map((c) => {
          return { label: c, value: c };
        })
    : [];

  return (
    <CreateEditStudentDialog
      currentEditstudent={currentEditStudent}
      dialogTitle="Create Student"
      displayedValidationErrorMessage={displayedValidationErrorMessage}
      existingClassNames={existingClassNames}
      isLoading={isLoading}
      selectedClassOptions={selectedClassOptions}
      onClose={closeDialog}
      onSubmitStudent={onSubmit}
    />
  );
};
