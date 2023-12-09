import { TableCell, Typography, alpha, useTheme } from '@mui/material';
import { Dayjs } from 'dayjs';
import { blue } from '@mui/material/colors';
import { FunctionComponent } from 'react';

import { CreateOrEditCourseBookEntryDialog } from '../../My/CourseBook/CreateOrEditCourseBookEntryDialog';
import { useDialog } from '../../../providers/DialogContext';
import { useCourse } from '../../../providers/CourseContext';

import { useScheduler } from './SchedulerContext';
import { cellStyles } from './SchedulerComponent';
import { ScheduleEvent } from './ScheduleEvent';

const scheduledCellStyles = {
  cursor: 'pointer',
  backgroundColor: blue[300],
};

type ContentCellProps = {
  cellEvent: ScheduleEvent | undefined;
  day: Dayjs;
  hour: number;
};

export const ContentCell: FunctionComponent<ContentCellProps> = ({
  cellEvent,
  hour,
  day,
}) => {
  const theme = useTheme();

  const { activeSchedule } = useScheduler();

  const { setDialog } = useDialog();

  const { currentCourse } = useCourse();

  const contentCellStyles = {
    cursor: 'pointer',
    '&:hover': {
      background: alpha(theme.palette.primary.main, 0.1),
    },
  };

  const isCellScheduled = (day: Dayjs, hour: number) => {
    if (activeSchedule.startDate.isSameOrAfter(day)) {
      return false;
    }

    const result = activeSchedule.scheduleEntries.some(
      (x) => x.dayOfWeek === day.getDayOfWeek() && x.hours.includes(hour),
    );

    if (result) {
      return result;
    }

    return result;
  };

  return (
    <TableCell
      sx={{
        ...cellStyles,
        ...(isCellScheduled(day, hour)
          ? scheduledCellStyles
          : contentCellStyles),
      }}
      onClick={() =>
        // Todo: Provide Dialog component in scheduleContext, to make the schedule component generic
        setDialog({
          dialogComponent: CreateOrEditCourseBookEntryDialog,
          params: {
            day,
            hour,
            courseBookEntryId: cellEvent?.id,
            courseId: currentCourse.id,
          },
        })
      }
    >
      {cellEvent && <Typography>{cellEvent.title}</Typography>}
    </TableCell>
  );
};
