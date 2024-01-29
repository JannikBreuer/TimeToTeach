import {
  Box,
  FormControl,
  IconButton,
  InputLabel,
  Select,
  Stack,
  TextField,
} from '@mui/material';
import { FunctionComponent, useCallback, useMemo, useState } from 'react';
import { Dayjs } from 'dayjs';
import DeleteIcon from '@mui/icons-material/Delete';

import { DatePicker } from '../../Common/Picker/DatePicker';
import { PlannedHomework } from '../../../types/my/homework/plannedHomework';
import { CourseSchedule } from '../../../types/my/schedule/schedule';
import { SchoolHours } from '../../../constants/SchoolHours';

import { StyledSchoolHourMenuItem } from './StyledSchoolHourMenuItem';
import { StyledDay } from './StyledDaySelection';

type PlannedHomeworkProps = {
  selectedCourseBookEntryDay: Dayjs;
  plannedHomework: PlannedHomework;
  activeSchedule: CourseSchedule;
  handlePlannedHomeworkChanged: (plannedHomework: PlannedHomework) => void;
  handlePlannedHomeworkDelete: (homeworkId: string) => void;
};

export const PlannedHomeworkEntry: FunctionComponent<PlannedHomeworkProps> = ({
  plannedHomework,
  selectedCourseBookEntryDay,
  activeSchedule,
  handlePlannedHomeworkChanged,
  handlePlannedHomeworkDelete,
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
      <Stack direction="row" spacing={0.5}>
        <DatePicker
          shouldDisableDate={(date) =>
            date.isBefore(selectedCourseBookEntryDay)
          }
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
        <FormControl sx={{ width: '40%' }}>
          <InputLabel id="hour-select-label">Hour</InputLabel>
          <Select
            id="hour-select"
            label="Hour"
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
        <TextField
          label="Title"
          sx={{ width: '60%' }}
          value={updatedTitle}
          onBlur={handleTitleChange}
          onChange={(event) => setUpdatedTitleValue(event.target.value)}
        />
        <IconButton
          onClick={() =>
            handlePlannedHomeworkDelete(plannedHomework.homeworkId)
          }
        >
          <DeleteIcon />
        </IconButton>
      </Stack>
    </Box>
  );
};
