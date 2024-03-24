import {
  Box,
  TextField,
  FormControl,
  InputLabel,
  Select,
  Alert,
  IconButton,
  Stack,
} from '@mui/material';
import { FunctionComponent, useMemo, useState } from 'react';
import dayjs, { Dayjs } from 'dayjs';
import { Controller, DefaultValues, useForm, useWatch } from 'react-hook-form';
import CheckIcon from '@mui/icons-material/Check';
import CancelIcon from '@mui/icons-material/Cancel';
import AddIcon from '@mui/icons-material/Add';

import { SchoolHours } from '../../../../constants/SchoolHours';
import { CourseSchedule } from '../../../../types/my/schedule/schedule';
import { DatePicker } from '../../../Common/Picker/DatePicker';
import { NewPlannedHomework } from '../../../../types/my/homework/newPlannedHomework';
import { StyledDay } from '../StyledDaySelection';
import { StyledSchoolHourMenuItem } from '../StyledSchoolHourMenuItem';

type AddNewPlannedHomeworkEntryProps = {
  onSubmit: (newPlannedHomework: NewPlannedHomework) => void;
  activeSchedule: CourseSchedule;
  selectedCourseBookEntryDay: Dayjs;
};

type NewPlannedHomeworkDto = {
  newPlannedHomeworkTitle: string;
  plannedHour: number;
  plannedDate: Dayjs;
};

export const AddNewPlannedHomeworkEntry: FunctionComponent<
  AddNewPlannedHomeworkEntryProps
> = ({ onSubmit, activeSchedule, selectedCourseBookEntryDay }) => {
  const [isAddingNewPlannedHomework, setIsAddingNewPlannedHomework] =
    useState<boolean>(false);

  const highlightedWeekDays = useMemo(() => {
    return activeSchedule.scheduleEntries.map((x) => x.dayOfWeek);
  }, [activeSchedule]);

  const defaultValues: DefaultValues<NewPlannedHomeworkDto> = {
    plannedDate: dayjs().add(1, 'day'),
    plannedHour: 1,
  };

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<NewPlannedHomeworkDto>({ defaultValues });

  const dateInputValue = useWatch({
    control,
    name: 'plannedDate',
  });

  const saveNewPlannedHomeworkEntry = handleSubmit((data) => {
    onSubmit({
      ...data,
      title: data.newPlannedHomeworkTitle,
      // just generate a rndom uuid so you can edit the homework later on befor saving it
      homeworkId: crypto.randomUUID(),
      newFiles: [],
      existingFiles: [],
    });

    setIsAddingNewPlannedHomework(false);

    reset({ ...defaultValues });
  });

  return (
    <Box>
      {isAddingNewPlannedHomework && (
        <Box>
          <Stack spacing={1}>
            <TextField
              label="Title"
              {...register('newPlannedHomeworkTitle', {
                required: {
                  value: true,
                  message: 'Enter a title!',
                },
              })}
            />
            {errors.newPlannedHomeworkTitle && (
              <Alert severity="error">
                {errors.newPlannedHomeworkTitle.message}
              </Alert>
            )}
            <Box>
              <Stack direction="row" spacing={1}>
                <Controller
                  control={control}
                  name="plannedDate"
                  render={({ field: { value, onChange } }) => (
                    <DatePicker
                      {...register('plannedDate', {
                        required: {
                          value: true,
                          message: 'Please enter a date',
                        },
                        validate: {
                          validDate: (date) =>
                            date.isAfter(selectedCourseBookEntryDay) ||
                            'Enter a future date',
                        },
                      })}
                      shouldDisableDate={(date) =>
                        date.isBefore(selectedCourseBookEntryDay)
                      }
                      slotProps={{
                        day: {
                          highlightedWeekDays,
                        } as any,
                      }}
                      slots={{
                        day: StyledDay,
                      }}
                      value={value}
                      onChange={onChange}
                    />
                  )}
                />
                <FormControl fullWidth>
                  <InputLabel id="hour-select-label">Hour</InputLabel>
                  <Controller
                    control={control}
                    name="plannedHour"
                    render={({ field: { value, onChange } }) => (
                      <Select
                        disabled={!dateInputValue}
                        id="hour-select"
                        label="Hour"
                        labelId="hour-select-label"
                        value={value}
                        fullWidth
                        onChange={onChange}
                      >
                        {SchoolHours.map((hour) =>
                          StyledSchoolHourMenuItem(
                            activeSchedule,
                            hour,
                            dateInputValue,
                          ),
                        )}
                      </Select>
                    )}
                  />
                </FormControl>
              </Stack>
              {errors.plannedDate && (
                <Alert severity="error">{errors.plannedDate.message}</Alert>
              )}
              {errors.plannedHour && (
                <Alert severity="error">{errors.plannedHour.message}</Alert>
              )}
            </Box>
          </Stack>
        </Box>
      )}
      <Box sx={{ display: 'flex', justifyContent: 'center' }}>
        {isAddingNewPlannedHomework ? (
          <Box>
            <IconButton
              color="success"
              onClick={() => {
                saveNewPlannedHomeworkEntry();
              }}
            >
              <CheckIcon />
            </IconButton>
            <IconButton
              color="error"
              onClick={() => setIsAddingNewPlannedHomework(false)}
            >
              <CancelIcon />
            </IconButton>
          </Box>
        ) : (
          <IconButton
            disabled={isAddingNewPlannedHomework}
            onClick={() => setIsAddingNewPlannedHomework(true)}
          >
            <AddIcon />
          </IconButton>
        )}
      </Box>
    </Box>
  );
};
