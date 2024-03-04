import { Alert, TextField } from '@mui/material';
import { FunctionComponent } from 'react';
import { useForm } from 'react-hook-form';

import {
  CreateSubjectProps,
  useCreateSubject,
} from '../../../../hooks/mutation/Subject/useCreateSubject';
import { useDialog } from '../../../../providers/DialogContext';
import { SimpleFormDialog } from '../../../Common/Dialog/SimpleFormDialog';

type AddSubjectDialogProps = {
  existingSubjectNames: string[];
};

export const AddSubjectDialog: FunctionComponent<AddSubjectDialogProps> = ({
  existingSubjectNames,
}) => {
  const { closeDialog } = useDialog();

  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<CreateSubjectProps>();

  const onSuccess = () => {
    closeDialog();
  };

  const { mutate: createSubject, isPending } = useCreateSubject({
    onSuccessCallback: onSuccess,
  });

  const onSubmit = handleSubmit((data: CreateSubjectProps) => {
    // Todo: Check if subject already exists
    createSubject(data);
  });

  return (
    <SimpleFormDialog
      dialogContentText="Please enter a subject name that currently does not exists."
      dialogTitle="Add a new subject"
      isLoading={isPending}
      onClose={closeDialog}
      onSubmit={onSubmit}
    >
      <TextField
        {...register('name', {
          required: {
            value: true,
            message: 'Please enter a subject name.',
          },
          maxLength: {
            value: 25,
            message:
              'Subject name is too long. The max length for a subject name is 25 characters.',
          },
          validate: {
            unique: (name) =>
              !existingSubjectNames.some(
                (x) => x.toLowerCase() === name.toLowerCase(),
              ) || 'A subject with the same name already exists.',
          },
        })}
        label="Subject name"
        margin="dense"
        variant="standard"
        autoFocus
        fullWidth
      />
      {errors.name && <Alert severity="error">{errors.name.message}</Alert>}
    </SimpleFormDialog>
  );
};
