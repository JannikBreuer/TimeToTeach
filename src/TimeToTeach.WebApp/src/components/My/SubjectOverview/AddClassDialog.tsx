import { Alert, TextField } from '@mui/material';
import { FunctionComponent } from 'react';
import { useForm } from 'react-hook-form';

import {
  CreateClassProps,
  useCreateClass,
} from '../../../hooks/mutation/useCreateClass';
import { useDialog } from '../../../providers/DialogContext';
import { SimpleFormDialog } from '../../Common/Dialog/SimpleFormDialog';

export type AddClassModalProps = {
  correspondingSubjectName: string;
};

export const AddClassDialog: FunctionComponent<AddClassModalProps> = (
  props,
) => {
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<CreateClassProps>();

  const { closeDialog } = useDialog();

  const onSuccess = () => {
    closeDialog();
  };

  const { mutate: createClass, isLoading } = useCreateClass({
    onSuccessCallback: onSuccess,
  });

  const onSubmit = handleSubmit((data: CreateClassProps) => {
    data.subjectName = props.correspondingSubjectName;

    // Todo: Check if subject already exists
    createClass(data);
  });

  return (
    <>
      <SimpleFormDialog
        dialogContentText="Please enter a class name that currently does not exists under the selected subject."
        dialogTitle={`Add a new class to the subject ${props.correspondingSubjectName}`}
        isLoading={isLoading}
        onClose={closeDialog}
        onSubmit={onSubmit}
      >
        <TextField
          {...register('name', {
            required: {
              value: true,
              message: 'Please enter a class name.',
            },
            maxLength: {
              value: 50,
              message:
                'Class name is too long. The max length for a class name is 50 characters.',
            },
          })}
          label="Class name"
          margin="dense"
          variant="standard"
          autoFocus
          fullWidth
        />
        {errors.name && <Alert severity="error">{errors.name.message}</Alert>}
      </SimpleFormDialog>
    </>
  );
};
