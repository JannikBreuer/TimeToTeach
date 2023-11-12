import {
  Box,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
  alpha,
  useTheme,
} from '@mui/material';
import { blue, grey } from '@mui/material/colors';
import { Dayjs } from 'dayjs';

import { SchooLHoursCount as SchoolHoursCount } from '../../../constants/SchoolHours';
import { useActiveSchedule } from '../../../hooks/queries/Schedule/useActiveSchedule';
import { useCourse } from '../../../providers/CourseContext';
import { ContentLoadingError } from '../Error/ContentLoadingError';

import { Navigation } from './Navigation';
import { useScheduler } from './SchedulerContext';

export const SchedulerComponent = () => {
  const { weekDays } = useScheduler();

  const { currentCourse } = useCourse();

  const {
    isLoading: isLoadingSchedule,
    isError: isErrorLoadingSchedule,
    data: schedule,
  } = useActiveSchedule(currentCourse.id);

  const theme = useTheme();

  const cellStyles = {
    borderBottom: '1px solid',
    borderLeft: '1px solid',
    borderColor: grey[300],
  };

  const scheduledCellStyles = {
    backgroundColor: blue[100],
  };

  const contentCellStyles = {
    cursor: 'pointer',
    '&:hover': {
      background: alpha(theme.palette.primary.main, 0.1),
    },
  };

  if (isLoadingSchedule) {
    return <Skeleton />;
  }

  if (isErrorLoadingSchedule) {
    <ContentLoadingError errorMessage="Failed to load the schedule configuration!" />;
  }

  const isCellScheduled = (day: Dayjs, hour: number) => {
    if (!schedule) {
      throw new Error('Schedule cannot be null|undefined');
    }

    if (schedule.startDate.isAfter(day)) {
      return false;
    }

    return schedule.scheduleEntries.indexOf(
      (x) => x.dayOfWeek === day.getDayOfWeek() && x.hours.includes(hour) >,
    );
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

    for (let index = 1; index <= SchoolHoursCount; index++) {
      cells.push(
        <TableCell
          key={`${day}-${index}-cell`}
          sx={{
            ...cellStyles,
            ...contentCellStyles,
            // background: schedule?.startDate.isBefore(day) && day.day(),
          }}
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
