import { Alert, TextField } from '@mui/material';
import { FunctionComponent, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';

import {
  RenameClassProps,
  useRenameClass,
} from '../../../hooks/mutation/useRenameClass';
import { useDialog } from '../../../providers/DialogContext';
import { Student } from '../../../types/my/student';
import { SimpleFormDialog } from '../../Common/Dialog/SimpleFormDialog';
import {
  MultiSelect,
  MultiSelectOption,
} from '../../Common/Select/MultiSelect';

type EditClassModalProps = {
  currentClassName: string;
  correspondingSubjectName: string;
  existingClassNames: string[];
  existingStudents: Student[];
};

export const EditClassDialog: FunctionComponent<EditClassModalProps> = ({
  currentClassName,
  existingClassNames,
  existingStudents,
}) => {
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<RenameClassProps>();

  // Does it really makes sense to cache this value since the component is thrown
  // away after the dialog is closed and the cache from useMemo should also
  // be cleared, or?
  const existingStudentOptions = useMemo<MultiSelectOption[]>(
    () =>
      existingStudents.map((s) => {
        return { label: `${s.lastName}, ${s.firstName}`, value: s.id };
      }),
    [existingStudents],
  );

  const alreadySelectedStudents = existingStudents
    .filter((s) => s.classes.includes(currentClassName))
    .map((s) => s.id);

  const [selectedStudentIds, setSelectedStudentIds] = useState<string[]>(
    alreadySelectedStudents,
  );

  const { closeDialog } = useDialog();

  const onSuccess = () => {
    closeDialog();
  };

  const { isLoading, mutate: renameClass } = useRenameClass({
    onSuccessCallback: onSuccess,
  });

  const onSubmit = handleSubmit((data) => {
    data.currentClassName = currentClassName;

    renameClass(data);
  });

  return (
    <SimpleFormDialog
      dialogTitle="Edit class"
      isLoading={isLoading}
      onClose={closeDialog}
      onSubmit={onSubmit}
    >
      <TextField
        {...register('newClassName', {
          required: {
            value: true,
            message: 'Please enter a class name.',
          },
          maxLength: {
            value: 50,
            message:
              'Class name is too long. The max length for a class name is 50 characters.',
          },
          validate: {
            unique: (name) =>
              !existingClassNames.some(
                (x) => x.toLowerCase() === name.toLowerCase(),
              ) || 'A class with the same name already exists.',
          },
        })}
        label="New class name"
        margin="dense"
        variant="standard"
        autoFocus
        fullWidth
      />
      {/* <MultiSelect selectedItems={} /> */}
      {errors.newClassName && (
        <Alert severity="error">{errors.newClassName.message}</Alert>
      )}
      <MultiSelect
        items={existingStudentOptions}
        labelText="Students"
        selectedItems={selectedStudentIds}
        setSelectedItems={setSelectedStudentIds}
      />
    </SimpleFormDialog>
  );
};
