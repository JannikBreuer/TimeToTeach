import { Badge } from '@mui/material';
import { PickersDayProps, PickersDay } from '@mui/x-date-pickers';
import { Dayjs } from 'dayjs';

import { DayOfWeek } from '../../../types/global/DayOfWeek';

export function StyledDay(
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

  return isHighlighted ? (
    <Badge color="secondary" variant="dot">
      <PickersDay
        {...other}
        day={day}
        outsideCurrentMonth={outsideCurrentMonth}
      />
    </Badge>
  ) : (
    <PickersDay
      {...other}
      day={day}
      outsideCurrentMonth={outsideCurrentMonth}
    />
  );
}
