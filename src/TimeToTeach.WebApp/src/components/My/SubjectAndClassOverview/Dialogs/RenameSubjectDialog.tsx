import { Alert, TextField } from '@mui/material';
import { FunctionComponent } from 'react';
import { useForm } from 'react-hook-form';

import {
  RenameSubjectProps,
  useRenameSubject,
} from '../../../../hooks/mutation/Subject/useRenameSubject';
import { useDialog } from '../../../../providers/DialogContext';
import { SimpleFormDialog } from '../../../Common/Dialog/SimpleFormDialog';

type RenameSubjectDialogProps = {
  currentSubjectName: string;
  existingSubjectNames: string[];
};

export const RenameSubjectDialog: FunctionComponent<
  RenameSubjectDialogProps
> = ({ currentSubjectName, existingSubjectNames }) => {
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<RenameSubjectProps>();

  const { closeDialog } = useDialog();

  const onSuccess = () => {
    closeDialog();
  };

  const { isLoading, mutate: renameSubject } = useRenameSubject({
    onSuccessCallback: onSuccess,
  });

  const onSubmit = handleSubmit((data) => {
    data.currentSubjectName = currentSubjectName;

    renameSubject(data);
  });

  return (
    <SimpleFormDialog
      dialogContentText={`Rename subject '${currentSubjectName}' to:`}
      dialogTitle="Rename subject"
      isLoading={isLoading}
      onClose={closeDialog}
      onSubmit={onSubmit}
    >
      <TextField
        {...register('newSubjectName', {
          required: {
            value: true,
            message: 'Please enter a subject name.',
          },
          maxLength: {
            value: 50,
            message:
              'Subject name is too long. The max length for a subject name is 50 characters.',
          },
          validate: {
            unique: (name) =>
              !existingSubjectNames.some(
                (x) => x.toLowerCase() === name.toLowerCase(),
              ) || 'A subject with the same name already exists.',
          },
        })}
        label="New subject name"
        margin="dense"
        variant="standard"
        autoFocus
        fullWidth
      />
      {errors.newSubjectName && (
        <Alert severity="error">{errors.newSubjectName.message}</Alert>
      )}
    </SimpleFormDialog>
  );
};
