import { Badge, MenuItem } from '@mui/material';
import { Dayjs } from 'dayjs';

import { CourseSchedule } from '../../../types/my/schedule/schedule';

export function StyledSchoolHourMenuItem(
  activeSchedule: CourseSchedule,
  hour: number,
  selectedDate: Dayjs,
) {
  if (selectedDate && selectedDate.isValid()) {
    const existingScheduleEntry = activeSchedule.scheduleEntries.find(
      (x) => x.dayOfWeek == selectedDate.getDayOfWeek(),
    );

    if (existingScheduleEntry && existingScheduleEntry.hours.includes(hour)) {
      return (
        <MenuItem
          key={`${hour}-menu-item`}
          sx={{ color: 'primary.main' }}
          value={hour}
        >
          <Badge color="secondary" variant="dot">
            {hour}
          </Badge>
        </MenuItem>
      );
    }
  }

  return (
    <MenuItem key={`${hour}-menu-item`} value={hour}>
      {hour}
    </MenuItem>
  );
}
