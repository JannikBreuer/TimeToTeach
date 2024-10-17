import { FunctionComponent, useState } from 'react';

import { useDialog } from '../../../providers/DialogContext';
import {
  NOTIFICATION_TYPE,
  useNotification,
} from '../../../providers/NotificationContext';
import { StudentWithClassNames } from '../../../types/my/student/studentWithClassNames';
import { CreateOrUpdateStudent } from '../../../types/my/student/createOrUpdateStudent';
import { useUpdateStudent } from '../../../hooks/mutation/Student/useUpdateStudent';
import { ClassGeneralInfo } from '../../../types/my/class/classGeneralInfo';

import { CreateEditStudentDialog } from './CreateEditStudentDialog';

type CreateStudentDialogProps = {
  existingClasses: ClassGeneralInfo[];

  existingStudents: StudentWithClassNames[];

  currentEditStudent: StudentWithClassNames;
};

export const EditStudentDialog: FunctionComponent<CreateStudentDialogProps> = ({
  existingClasses,

  existingStudents,

  currentEditStudent,
}) => {
  const { closeDialog } = useDialog();

  const { createNotification } = useNotification();

  const [displayedValidationErrorMessage, setDisplayedValidationErrorMessage] =
    useState<string>();

  const onSuccess = () => {
    createNotification(
      'Successfully updated the student!',

      NOTIFICATION_TYPE.SUCCESS,
    );

    closeDialog();
  };

  const { mutate: updateStudent, isPending } = useUpdateStudent({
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

    data.id = currentEditStudent.id;

    updateStudent({
      id: data.id,

      firstName: data.firstName,

      lastName: data.lastName,

      relatedClassNames: data.relatedClassNames,
    });
  };

  const selectedClassOptions = currentEditStudent.classes
    ? existingClasses.filter((c) => currentEditStudent.classes.includes(c.name))
    : [];

  return (
    <CreateEditStudentDialog
      currentEditstudent={currentEditStudent}
      dialogTitle="Edit Student"
      displayedValidationErrorMessage={displayedValidationErrorMessage}
      existingClasses={existingClasses}
      isLoading={isPending}
      preSelectedClasses={selectedClassOptions}
      onClose={closeDialog}
      onSubmitStudent={onSubmit}
    />
  );
};
