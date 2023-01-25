import { Alert, TextField } from '@mui/material';
import { FunctionComponent } from 'react';
import { useForm } from 'react-hook-form';

import {
  RenameClassProps,
  useRenameClass,
} from '../../../hooks/mutation/useRenameClass';
import { useDialog } from '../../../providers/DialogContext';
import { SimpleFormDialog } from '../../Common/Dialog/SimpleFormDialog';

type RenameClassModalProps = {
  currentClassName: string;
  correspondingSubjectName: string;
  existingClassNames: string[];
};

export const RenameClassDialog: FunctionComponent<RenameClassModalProps> = ({
  currentClassName,
  correspondingSubjectName,
  existingClassNames,
}) => {
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<RenameClassProps>();

  const { closeDialog } = useDialog();

  const onSuccess = () => {
    closeDialog();
  };

  const { isLoading, mutate: renameClass } = useRenameClass({
    onSuccessCallback: onSuccess,
  });

  const onSubmit = handleSubmit((data) => {
    data.currentClassName = currentClassName;
    data.subjectName = correspondingSubjectName;

    renameClass(data);
  });

  return (
    <SimpleFormDialog
      dialogContentText={`Rename class '${currentClassName}' to:`}
      dialogTitle="Rename class"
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
      {errors.newClassName && (
        <Alert severity="error">{errors.newClassName.message}</Alert>
      )}
    </SimpleFormDialog>
  );
};
