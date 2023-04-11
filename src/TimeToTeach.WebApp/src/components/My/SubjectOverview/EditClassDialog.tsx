import { Alert, TextField } from '@mui/material';
import { FunctionComponent, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';

import {
  UpdateClassProps,
  useUpdateClass,
} from '../../../hooks/mutation/Class/useUpdateClass';
import { useDialog } from '../../../providers/DialogContext';
import { StudentWithClassNames } from '../../../types/my/studentWithClassNames';
import { SimpleFormDialog } from '../../Common/Dialog/SimpleFormDialog';
import {
  MultiAutoComplete,
  MultiAutoCompleteOption,
} from '../../Common/Autocomplete/MultiAutoComplete';

type EditClassModalProps = {
  currentClassName: string;
  correspondingSubjectName: string;
  existingClassNames: string[];
  // Todo: Maybe it is better to get the students in the dialog so we dont force a reload
  // on the whole subjectItem component if we update the students of a class.
  existingStudents: StudentWithClassNames[];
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
  } = useForm<UpdateClassProps>();

  const alreadyTakenClassNames = existingClassNames.filter(
    (c) => c != currentClassName,
  );

  // Does it really makes sense to cache this value since the component is thrown
  // away after the dialog is closed and the cache from useMemo should also
  // be cleared, or?
  const existingStudentOptions = useMemo<MultiAutoCompleteOption[]>(
    () =>
      existingStudents.map((s) => {
        return { label: `${s.lastName}, ${s.firstName}`, value: s.id };
      }),
    [existingStudents],
  );

  const selectedStudentOptions = existingStudents
    .filter((s) => s.classes.includes(currentClassName))
    .map((s) => {
      return { label: `${s.lastName}, ${s.firstName}`, value: s.id };
    });

  const [selectedStudents, setSelectedStudents] = useState<
    MultiAutoCompleteOption[]
  >(selectedStudentOptions);

  const { closeDialog } = useDialog();

  const onSuccess = () => {
    closeDialog();
  };

  const { isLoading, mutate: updateClass } = useUpdateClass({
    onSuccessCallback: onSuccess,
  });

  const onSubmit = handleSubmit((data) => {
    data.currentClassName = currentClassName;
    data.studentIds = selectedStudents.map((x) => x.value);

    updateClass(data);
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
              !alreadyTakenClassNames.some(
                (x) => x.toLowerCase() === name?.toLowerCase(),
              ) || 'A class with the same name already exists.',
          },
        })}
        defaultValue={currentClassName}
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
      <MultiAutoComplete
        items={existingStudentOptions}
        labelText="Students"
        placeholderText="Select students"
        selectedItems={selectedStudents}
        setSelectedItems={setSelectedStudents}
        sx={{ mt: 2 }}
      />
    </SimpleFormDialog>
  );
};
