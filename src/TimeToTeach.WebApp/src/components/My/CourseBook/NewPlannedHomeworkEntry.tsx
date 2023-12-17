import {
  Box,
  TextField,
  FormControl,
  InputLabel,
  Select,
  Alert,
  IconButton,
} from '@mui/material';
import { FunctionComponent, useMemo } from 'react';
import { Dayjs } from 'dayjs';
import { Controller, useForm, useWatch } from 'react-hook-form';
import AddIcon from '@mui/icons-material/Add';
import CancelIcon from '@mui/icons-material/Cancel';

import { SchoolHours } from '../../../constants/SchoolHours';
import { CourseSchedule } from '../../../types/my/schedule/schedule';
import { PlannedHomework } from '../../../types/my/homework/plannedHomework';
import { DatePicker } from '../../Common/Picker/DatePicker';

import { StyledDay } from './StyledDaySelection';
import { StyledSchoolHourMenuItem } from './StyledSchoolHourMenuItem';

type NewPlannedHomeworkEntryProps = {
  onSubmit: (newPlannedHomework: PlannedHomework) => void;
  activeSchedule: CourseSchedule;
  onCancleCreateNewPlannedHomeworkEntry: () => void;
};

type NewPlannedHomework = {
  title: string;
  hour: number;
  date: Dayjs;
};

export const NewPlannedHomeworkEntry: FunctionComponent<
  NewPlannedHomeworkEntryProps
> = ({ onSubmit, activeSchedule, onCancleCreateNewPlannedHomeworkEntry }) => {
  const highlightedWeekDays = useMemo(() => {
    return activeSchedule.scheduleEntries.map((x) => x.dayOfWeek);
  }, [activeSchedule]);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<NewPlannedHomework>();

  const dateInputValue = useWatch({
    control,
    name: 'date',
  });

  const saveNewPlannedHomeworkEntry = handleSubmit((data) => {
    onSubmit({
      ...data,
      // just generate a rndom uuid so you can edit the homework later on befor saving it
      homeworkId: crypto.randomUUID(),
    });
  });

  return (
    <Box>
      <TextField
        {...register('title', {
          required: {
            value: true,
            message: 'Enter a title!',
          },
        })}
      />
      {errors.title && <Alert severity="error">{errors.title.message}</Alert>}
      <Controller
        control={control}
        name="date"
        render={({ field: { value, onChange } }) => (
          <DatePicker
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
      {errors.date && <Alert severity="error">{errors.date.message}</Alert>}
      <FormControl>
        <InputLabel id="hour-select-label" />
        <Controller
          control={control}
          name="hour"
          render={({ field: { value, onChange } }) => (
            <Select
              disabled={!dateInputValue}
              id="hour-select"
              labelId="hour-select-label"
              value={value}
              onChange={onChange}
            >
              {SchoolHours.map((hour) =>
                StyledSchoolHourMenuItem(activeSchedule, hour, dateInputValue),
              )}
            </Select>
          )}
        />
        {errors.hour && <Alert severity="error">{errors.hour.message}</Alert>}
      </FormControl>

      <IconButton color="success" onClick={saveNewPlannedHomeworkEntry}>
        <AddIcon />
      </IconButton>
      <IconButton color="error" onClick={onCancleCreateNewPlannedHomeworkEntry}>
        <CancelIcon />
      </IconButton>
    </Box>
  );
};
