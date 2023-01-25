import { Alert, TextField } from '@mui/material';
import { FunctionComponent } from 'react';
import { useForm } from 'react-hook-form';

import {
  CreateClassProps,
  useCreateClass,
} from '../../../hooks/mutation/useCreateClass';
import { useDialog } from '../../../providers/DialogContext';
import {
  NOTIFICATION_TYPE,
  useNotification,
} from '../../../providers/NotificationContext';
import { SimpleFormDialog } from '../../Common/Dialog/SimpleFormDialog';

export type AddClassModalProps = {
  correspondingSubjectName: string;
  existingClassNames: string[];
};

export const AddClassDialog: FunctionComponent<AddClassModalProps> = ({
  correspondingSubjectName,
  existingClassNames,
}) => {
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<CreateClassProps>();

  const { closeDialog } = useDialog();
  const { createNotification } = useNotification();

  const onSuccess = () => {
    createNotification(
      'Successfully created the class!',
      NOTIFICATION_TYPE.SUCCESS,
    );
    closeDialog();
  };

  const { mutate: createClass, isLoading } = useCreateClass({
    onSuccessCallback: onSuccess,
  });

  const onSubmit = handleSubmit((data: CreateClassProps) => {
    data.subjectName = correspondingSubjectName;

    createClass(data);
  });

  return (
    <SimpleFormDialog
      dialogContentText="Please enter a class name that currently does not exists under the selected subject."
      dialogTitle={`Add a new class to the subject ${correspondingSubjectName}`}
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
            value: 25,
            message:
              'Class name is too long. The max length for a class name is 25 characters.',
          },
          validate: {
            unique: (name) =>
              !existingClassNames.some(
                (x) => x.toLowerCase() === name.toLowerCase(),
              ) || 'A class with the same name already exists.',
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
  );
};
