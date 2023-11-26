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
import { useDialog } from '../../../providers/DialogContext';

import { Navigation } from './Navigation';
import { useScheduler } from './SchedulerContext';
import { CreateOrEditScheduleEventDialog } from './ScheduleEvent/CreateOrEditScheduleEventDialog';

export const SchedulerComponent = () => {
  const { weekDays } = useScheduler();

  const { currentCourse } = useCourse();

  const theme = useTheme();

  const { setDialog } = useDialog();

  const {
    isLoading: isLoadingSchedule,
    isError: isErrorLoadingSchedule,
    data: schedule,
  } = useActiveSchedule(currentCourse.id);

  const cellStyles = {
    borderBottom: '1px solid',
    borderLeft: '1px solid',
    borderColor: grey[300],
  };

  const scheduledCellStyles = {
    cursor: 'pointer',
    backgroundColor: blue[300],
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

    if (schedule.startDate.isSameOrAfter(day)) {
      return false;
    }

    const result = schedule.scheduleEntries.some(
      (x) => x.dayOfWeek === day.getDayOfWeek() && x.hours.includes(hour),
    );

    if (result) {
      return result;
    }

    return result;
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
      <TableCell
        key={`${day}-${hour}-cell`}
        sx={{
          ...cellStyles,
          ...(isCellScheduled(day, hour)
            ? scheduledCellStyles
            : contentCellStyles),
        }}
        onClick={() =>
          setDialog({
            dialogComponent: CreateOrEditScheduleEventDialog,
          })
        }
      >
        {/* Todo: Render the entered event */}
      </TableCell>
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
      <Table stickyHeader>
        {renderHeader()}
        {renderRows()}
      </Table>
    </Box>
  );
};
