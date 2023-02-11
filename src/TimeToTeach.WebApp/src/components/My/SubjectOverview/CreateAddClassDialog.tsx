import { Alert, Autocomplete, TextField } from '@mui/material';
import { FunctionComponent } from 'react';
import { useForm } from 'react-hook-form';

import { useAddClassToSubject } from '../../../hooks/mutation/useAddClassToSubject';
import { useCreateClass } from '../../../hooks/mutation/useCreateClass';
import { useDialog } from '../../../providers/DialogContext';
import {
  NOTIFICATION_TYPE,
  useNotification,
} from '../../../providers/NotificationContext';
import { SimpleFormDialog } from '../../Common/Dialog/SimpleFormDialog';

export type AddClassModalProps = {
  correspondingSubjectName: string;
  existingClassNames: string[];
  existingSubjectClassNames: string[];
};

type CreateOrAddClassRequest = {
  className: string;
};

export const CreateAddClassDialog: FunctionComponent<AddClassModalProps> = ({
  correspondingSubjectName,
  existingClassNames,
  existingSubjectClassNames,
}) => {
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<CreateOrAddClassRequest>();

  const { closeDialog } = useDialog();
  const { createNotification } = useNotification();

  const onSuccessfullyCreateClass = () => {
    createNotification(
      'Successfully created the class!',
      NOTIFICATION_TYPE.SUCCESS,
    );
    closeDialog();
  };

  const onSuccessfullyAddedClass = () => {
    createNotification('Successfully added class!', NOTIFICATION_TYPE.SUCCESS);
    closeDialog();
  };

  const { mutate: addClassToSubject, isLoading: isAddingClassToSubject } =
    useAddClassToSubject({
      onSuccessCallback: onSuccessfullyAddedClass,
    });

  const { mutate: createClass, isLoading: isCreatingClass } = useCreateClass({
    onSuccessCallback: onSuccessfullyCreateClass,
  });

  const onSubmit = handleSubmit((data: CreateOrAddClassRequest) => {
    console.log(correspondingSubjectName);

    if (existingClassNames.includes(data.className)) {
      addClassToSubject({
        className: data.className,
        subjectName: correspondingSubjectName,
      });

      return;
    }

    createClass({
      name: data.className,
      subjectName: correspondingSubjectName,
    });
  });

  return (
    <SimpleFormDialog
      dialogContentText="Please enter a class name that currently does not exists under the selected subject."
      dialogTitle={`Create or add a new class to the subject ${correspondingSubjectName}`}
      isLoading={isCreatingClass || isAddingClassToSubject}
      onClose={closeDialog}
      onSubmit={onSubmit}
    >
      <Autocomplete
        options={existingClassNames
          .filter((x) => !existingSubjectClassNames.includes(x))
          .map((option) => option)}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Class name"
            margin="dense"
            variant="standard"
            autoFocus
            fullWidth
            {...register('className', {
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
                  !existingSubjectClassNames.some(
                    (x) => x.toLowerCase() === name.toLowerCase(),
                  ) || 'A class with the same name already exists.',
              },
            })}
          />
        )}
        freeSolo
      />
      {errors.className && (
        <Alert severity="error">{errors.className.message}</Alert>
      )}
    </SimpleFormDialog>
  );
};
