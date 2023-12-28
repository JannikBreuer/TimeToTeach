import { Alert, Divider, Stack, TextField } from '@mui/material';
import dayjs, { Dayjs } from 'dayjs';
import { useForm, Controller } from 'react-hook-form';
import { FunctionComponent } from 'react';

import { DatePicker } from '../../Common/Picker/DatePicker';
import { CreateOrUpdatePerformanceEntryProps } from '../../../hooks/mutation/Performance/CreateOrUpdatePerformanceEntryProps';
import { SimpleFormDialog } from '../../Common/Dialog/SimpleFormDialog';
import { GradeType } from '../../../types/my/grade/gradeType';

type CreateOrEditPerformanceProps = {
  isLoading: boolean;
  dialogTitle: string;
  onClose: () => void;
  onSubmitPerformance: (data: CreateOrUpdatePerformanceEntryProps) => void;
  courseId: string;
  gradeType: GradeType;
  performanceId?: string;
  performanceDisplayName?: string;
  createdAtFilterDate?: Dayjs;
};

export const CreateOrEditPerformanceEntry: FunctionComponent<
  CreateOrEditPerformanceProps
> = ({
  isLoading,
  dialogTitle,
  onClose,
  onSubmitPerformance,
  courseId,
  performanceId,
  gradeType,
  performanceDisplayName,
  createdAtFilterDate,
}) => {
  const {
    register,
    formState: { errors },
    handleSubmit,
    control,
  } = useForm<CreateOrUpdatePerformanceEntryProps>({
    defaultValues: {
      courseId,
      type: gradeType,
      createdAtFilterDate: createdAtFilterDate ?? dayjs(),
      performanceId,
      displayName: performanceDisplayName ?? '',
    },
  });

  const onSubmit = handleSubmit((data: CreateOrUpdatePerformanceEntryProps) => {
    onSubmitPerformance(data);
  });

  return (
    <SimpleFormDialog
      dialogTitle={dialogTitle}
      isLoading={isLoading}
      onClose={onClose}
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
          name="createdAtFilterDate"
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
