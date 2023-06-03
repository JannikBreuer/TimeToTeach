import { Alert, Divider, Stack, TextField } from '@mui/material';
import { useForm } from 'react-hook-form';
import { FunctionComponent } from 'react';
import dayjs from 'dayjs';

import { SimpleFormDialog } from '../../../components/Common/Dialog/SimpleFormDialog';
import {
  CreateCourseGradeEntryProps,
  useCreateGradeEntry,
} from '../../../hooks/mutation/CourseGradeEntry/useCreateCourseGradeEntry';
import { useDialog } from '../../../providers/DialogContext';
import { GradeType } from '../../../types/my/gradeType';
import { DatePicker } from '../../../components/Common/Picker/DatePicker';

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
  } = useForm<CreateCourseGradeEntryProps>({
    defaultValues: {
      subjectId,
      classId,
      type: gradeType,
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
        <DatePicker
          defaultValue={dayjs()}
          label="Created at:"
          maxDate={dayjs()}
        />
      </Stack>
    </SimpleFormDialog>
  );
};
