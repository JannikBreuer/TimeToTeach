import { Alert, Divider, Stack, TextField } from '@mui/material';
import { Controller, useForm } from 'react-hook-form';
import { FunctionComponent } from 'react';
import dayjs from 'dayjs';

import { SimpleFormDialog } from '../../Common/Dialog/SimpleFormDialog';
import {
  CreateCourseGradeEntryProps,
  useCreateGradeEntry,
} from '../../../hooks/mutation/CourseGradeEntry/useCreateCourseGradeEntry';
import { useDialog } from '../../../providers/DialogContext';
import { GradeType } from '../../../types/my/gradeType';
import { DatePicker } from '../../Common/Picker/DatePicker';

type CreateCourseGradeEntryDialogProps = {
  subjectId: string;
  classId: string;
  gradeType: GradeType;
};

export const CreateCourseGradeEntryDialog: FunctionComponent<
  CreateCourseGradeEntryDialogProps
> = ({ subjectId, classId, gradeType }) => {
  const { closeDialog } = useDialog();

  const onSuccess = () => {
    closeDialog();
  };

  const { mutate: createCourseGradeEntry, isLoading } = useCreateGradeEntry({
    onSuccessCallback: onSuccess,
  });

  const {
    register,
    formState: { errors },
    handleSubmit,
    control,
  } = useForm<CreateCourseGradeEntryProps>({
    defaultValues: {
      subjectId,
      classId,
      type: gradeType,
      createdAt: dayjs(),
    },
  });

  const onSubmit = handleSubmit((data: CreateCourseGradeEntryProps) => {
    createCourseGradeEntry(data);
  });

  return (
    <SimpleFormDialog
      dialogTitle="Create new grade row"
      isLoading={isLoading}
      onClose={closeDialog}
      onSubmit={onSubmit}
    >
      <Stack divider={<Divider />} spacing={2}>
        <TextField
          {...register('displayName', {
            required: {
              value: true,
              message: 'Please enter a display name.',
            },
            maxLength: {
              value: 10,
              message:
                'Display name is too long. The max length for a display name is 10 characters.',
            },
          })}
          label="Displayname"
          margin="dense"
          variant="outlined"
          autoFocus
          fullWidth
        />
        {errors.displayName && (
          <Alert severity="error">{errors.displayName.message}</Alert>
        )}
        <Controller
          control={control}
          name="createdAt"
          render={({ field: { value, onChange } }) => (
            <DatePicker
              maxDate={dayjs()}
              outerLabel="Created at:"
              value={value}
              onChange={onChange}
            />
          )}
        />
      </Stack>
    </SimpleFormDialog>
  );
};
