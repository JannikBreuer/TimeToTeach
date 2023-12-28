import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
  useTheme,
} from '@mui/material';
import { grey } from '@mui/material/colors';
import { Dayjs } from 'dayjs';

import { SchoolHoursCount as SchoolHoursCount } from '../../../constants/SchoolHours';

import { Navigation } from './Navigation';
import { useScheduler } from './SchedulerContext';
import { ContentCell } from './ContentCell';

export const cellStyles = {
  borderBottom: '1px solid',
  borderLeft: '1px solid',
  borderColor: grey[300],
};

export const SchedulerComponent = () => {
  const { weekDays, scheduleEvents } = useScheduler();

  const theme = useTheme();

  const getCellEvent = (day: Dayjs, hour: number) => {
    // This is not performant if the list is big. We maybe should load a range of events in the background so
    // that we don't have to load all events
    return scheduleEvents.find((x) => x.day.isSame(day) && x.hour === hour);
  };

  const renderHeader = () => {
    return (
      <TableHead>
        <TableRow>
          <TableCell />
          {weekDays.map((day) => (
            <TableCell key={day.day()} sx={cellStyles}>
              <Typography
                sx={{
                  color: day.isToday() ? theme.palette.primary.main : '',
                }}
                variant="subtitle2"
              >
                {day.format('DD-ddd')}
              </Typography>
            </TableCell>
          ))}
        </TableRow>
      </TableHead>
    );
  };

  const rowCells = (hour: number) => {
    return weekDays.map((day) => (
      <ContentCell
        key={`${day}-${hour}-cell`}
        cellEvent={getCellEvent(day, hour)}
        day={day}
        hour={hour}
      />
    ));
  };

  const renderRows = () => {
    // Render hour and week rows.
    return (
      <TableBody>
        {[...Array(SchoolHoursCount)].map((_, index) => (
          <TableRow key={`${index + 1}-row`}>
            <TableCell>
              <Typography variant="subtitle2">{index + 1}</Typography>
            </TableCell>
            {rowCells(index + 1)}
          </TableRow>
        ))}
      </TableBody>
    );
  };

  return (
    <Box>
      <Navigation />
      <Table sx={{ tableLayout: 'fixed' }} stickyHeader>
        {renderHeader()}
        {renderRows()}
      </Table>
    </Box>
  );
};
