import { Box, Typography } from '@mui/material';
import dayjs, { Dayjs } from 'dayjs';

function getDaysOfWeek(date: Dayjs) : Dayjs[] {
  const startOfWeek = date.startOf('week');
  const endOfWeek = date.endOf('week');

  const days: Dayjs[] = [];

  let currentDay = startOfWeek;

  while (currentDay.isSameOrBefore(endOfWeek, 'day')) {
    days.push(currentDay);
    currentDay = currentDay.add(1, 'day');
  }

  return days;
}


export const Scheduler = () => {
  const weekDaysCount = 7;

  const daysOfTheWeek = getDaysOfWeek(dayjs())
  
    return (
    <Box
      sx={{ display: 'grid', gridTemplateColumns: `repeat(${weekDaysCount}, 1fr)` }}
    >
      {daysOfTheWeek.map((day) => (
        <Box>
          <Typography>{day.format('dddd')}</Typography>          
        </Box>
      ))}
      </Box>
  );
};
