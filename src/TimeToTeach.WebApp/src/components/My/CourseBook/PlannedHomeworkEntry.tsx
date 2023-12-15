import {
  Badge,
  Box,
  FormControl,
  Input,
  InputLabel,
  MenuItem,
  Select,
} from '@mui/material';
import { FunctionComponent, useCallback, useMemo } from 'react';
import { PickersDay, PickersDayProps } from '@mui/x-date-pickers';
import { Dayjs } from 'dayjs';

import { DatePicker } from '../../Common/Picker/DatePicker';
import { PlannedHomework } from '../../../types/my/homework/plannedHomework';
import { DayOfWeek } from '../../../types/global/DayOfWeek';
import { CourseSchedule } from '../../../types/my/schedule/schedule';
import { SchoolHours } from '../../../constants/SchoolHours';

type PlannedHomeworkProps = {
  plannedHomework: PlannedHomework;
  activeSchedule: CourseSchedule;
  handlePlannedHomeworkChanged: (plannedHomework: PlannedHomework) => void;
};

function StyledDay(
  props: PickersDayProps<Dayjs> & { highlightedWeekDays?: DayOfWeek[] },
) {
  const {
    highlightedWeekDays = [],
    day,
    outsideCurrentMonth,
    ...other
  } = props;

  const isHighlighted =
    !outsideCurrentMonth &&
    highlightedWeekDays.indexOf(day.getDayOfWeek()) >= 0;

  return (
    <Badge
      key={props.day.toString()}
      badgeContent={isHighlighted ? '🌚' : undefined}
      overlap="circular"
    >
      <PickersDay
        {...other}
        day={day}
        outsideCurrentMonth={outsideCurrentMonth}
      />
    </Badge>
  );
}

function StyledSchoolHourMenuItem(
  activeSchedule: CourseSchedule,
  hour: number,
  selectedDate: Dayjs,
) {
  const existingScheduleEntry = activeSchedule.scheduleEntries.find(
    (x) => x.dayOfWeek == selectedDate.getDayOfWeek(),
  );

  if (existingScheduleEntry && existingScheduleEntry.hours.includes(hour)) {
    return (
      <MenuItem
        key={`${hour}-menu-item`}
        sx={{ backgroundColor: 'primary.main' }}
        value={hour}
      >
        {hour}
      </MenuItem>
    );
  }

  return (
    <MenuItem key={`${hour}-menu-item`} value={hour}>
      {hour}
    </MenuItem>
  );
}

export const PlannedHomeworkEntry: FunctionComponent<PlannedHomeworkProps> = ({
  plannedHomework,
  activeSchedule,
  handlePlannedHomeworkChanged,
}) => {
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

  return (
    <Box>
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
          onChange={(hour) => handleHourChange(hour)}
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
      <Select />
    </Box>
  );
};
