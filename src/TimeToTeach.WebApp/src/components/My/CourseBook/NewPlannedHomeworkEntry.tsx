import { Box, TextField, FormControl, InputLabel, Select } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers';
import { FunctionComponent, useMemo } from 'react';
import { Dayjs } from 'dayjs';

import { SchoolHours } from '../../../constants/SchoolHours';
import { PlannedHomework } from '../../../types/my/homework/plannedHomework';

import { StyledDay } from './StyledDaySelection';
import { StyledSchoolHourMenuItem } from './StyledSchoolHourMenuItem';

type NewPlannedHomeworkEntry = {
  onSubmit: (plannedHomework: PlannedHomework) => void;
};

type NewPlannedHomework = {
  title: string;
  hour: number;
  date: Dayjs;
};

export const NewPlannedHomeworkEntry: FunctionComponent<
  NewPlannedHomeworkEntry
> = ({ onSubmit }) => {
  const highlightedWeekDays = useMemo(() => {
    return activeSchedule.scheduleEntries.map((x) => x.dayOfWeek);
  }, [activeSchedule]);

  return (
    <Box>
      <TextField
        value={}
        onBlur={handleTitleChange}
        onChange={(event) => setUpdatedTitleValue(event.target.value)}
      />
      <DatePicker
        slotProps={{
          day: {
            highlightedWeekDays,
          } as any,
        }}
        slots={{
          day: StyledDay,
        }}
        value={plannedHomework.date}
        onChange={(day) => handleDateChange(day)}
      />
      <FormControl>
        <InputLabel id="hour-select-label" />
        <Select
          id="hour-select"
          labelId="hour-select-label"
          value={plannedHomework.hour}
          onChange={(hour) => handleHourChange(hour.target.value as number)}
        >
          {SchoolHours.map((hour) =>
            StyledSchoolHourMenuItem(
              activeSchedule,
              hour,
              plannedHomework.date,
            ),
          )}
        </Select>
      </FormControl>
    </Box>
  );
};
