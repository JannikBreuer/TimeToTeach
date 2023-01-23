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
};

export const RenameClassDialog: FunctionComponent<RenameClassModalProps> = ({
  currentClassName,
  correspondingSubjectName,
}) => {
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<RenameClassProps>();

  const { closeDialog } = useDialog();

  const { isLoading, mutate: renameClass } = useRenameClass();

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
        })}
        label="New class name"
        margin="dense"
        variant="standard"
        autoFocus
        fullWidth
      />
      {errors.currentClassName && (
        <Alert severity="error">{errors.currentClassName.message}</Alert>
      )}
    </SimpleFormDialog>
  );
};
