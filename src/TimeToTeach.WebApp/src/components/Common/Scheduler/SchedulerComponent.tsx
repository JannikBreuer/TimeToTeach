import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
  alpha,
  useTheme,
} from '@mui/material';
import { grey } from '@mui/material/colors';
import dayjs, { Dayjs } from 'dayjs';
import { useEffect } from 'react';

import { getWeekDays } from './DateHelper';
import { Navigation } from './Navigation';
import { useScheduler } from './SchedulerContext';

export const SchedulerComponent = () => {
  const { schoolHourRowCount, weekDays } = useScheduler();

  const theme = useTheme();

  const cellStyles = {
    borderBottom: '1px solid',
    borderLeft: '1px solid',
    borderColor: grey[300],
  };

  const contentCellStyles = {
    cursor: 'pointer',
    '&:hover': {
      background: alpha(theme.palette.primary.main, 0.1),
    },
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

  const rowCells = (day: Dayjs) => {
    const cells = [];

    for (let index = 0; index < schoolHourRowCount; index++) {
      cells.push(
        <TableCell
          key={`${day}-${index}-cell`}
          sx={{ ...cellStyles, ...contentCellStyles }}
        >
          {/* Todo: Render the entered event */}
        </TableCell>,
      );
    }

    return cells;
  };

  const renderRows = () => {
    return (
      <TableBody>
        {weekDays.map((day) => (
          <TableRow key={`${day.day()}-row`}>
            <TableCell>
              <Typography variant="subtitle2">{day.day()}</Typography>
            </TableCell>
            {rowCells(day)}
          </TableRow>
        ))}
      </TableBody>
    );
  };

  return (
    <Box>
      <Navigation />
      <Table stickyHeader>
        {renderHeader()}
        {renderRows()}
      </Table>
    </Box>
  );
};
