import { Box, FormControl, InputLabel, Select, TextField } from '@mui/material';
import { FunctionComponent, useCallback, useMemo, useState } from 'react';
import { Dayjs } from 'dayjs';

import { DatePicker } from '../../Common/Picker/DatePicker';
import { PlannedHomework } from '../../../types/my/homework/plannedHomework';
import { CourseSchedule } from '../../../types/my/schedule/schedule';
import { SchoolHours } from '../../../constants/SchoolHours';

import { StyledSchoolHourMenuItem } from './StyledSchoolHourMenuItem';
import { StyledDay } from './StyledDaySelection';

type PlannedHomeworkProps = {
  plannedHomework: PlannedHomework;
  activeSchedule: CourseSchedule;
  handlePlannedHomeworkChanged: (plannedHomework: PlannedHomework) => void;
};

export const PlannedHomeworkEntry: FunctionComponent<PlannedHomeworkProps> = ({
  plannedHomework,
  activeSchedule,
  handlePlannedHomeworkChanged,
}) => {
  const [updatedTitle, setUpdatedTitleValue] = useState(plannedHomework.title);

  const highlightedWeekDays = useMemo(() => {
    return activeSchedule.scheduleEntries.map((x) => x.dayOfWeek);
  }, [activeSchedule]);

  const handleDateChange = useCallback(
    (day: Dayjs | null) => {
      const updatedPlannedHomework = plannedHomework;

      if (day) {
        updatedPlannedHomework.date = day;

        handlePlannedHomeworkChanged(updatedPlannedHomework);
      }
    },
    [handlePlannedHomeworkChanged, plannedHomework],
  );

  const handleHourChange = useCallback(
    (hour: number) => {
      const updatedPlannedHomework = plannedHomework;

      updatedPlannedHomework.hour = hour;

      handlePlannedHomeworkChanged(updatedPlannedHomework);
    },
    [handlePlannedHomeworkChanged, plannedHomework],
  );

  const handleTitleChange = useCallback(() => {
    if (updatedTitle != plannedHomework.title && updatedTitle.length > 0) {
      const updatedPlannedHomework = plannedHomework;

      updatedPlannedHomework.title = updatedTitle;

      handlePlannedHomeworkChanged(updatedPlannedHomework);
    }
  }, [handlePlannedHomeworkChanged, plannedHomework, updatedTitle]);

  return (
    <Box>
      <TextField
        value={updatedTitle}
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
