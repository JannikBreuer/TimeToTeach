import {
  Box,
  FormControl,
  IconButton,
  InputLabel,
  Select,
  Stack,
  TextField,
  Tooltip,
} from '@mui/material';
import {
  FunctionComponent,
  useCallback,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Dayjs } from 'dayjs';
import {
  CloudUpload as CloudUploadIcon,
  Delete as DeleteIcon,
} from '@mui/icons-material';

import { PlannedHomeworkBase } from '../../../../types/my/homework/plannedHomeworkBase';
import { DatePicker } from '../../../Common/Picker/DatePicker';
import { CourseSchedule } from '../../../../types/my/schedule/schedule';
import { SchoolHours } from '../../../../constants/SchoolHours';
import { StyledSchoolHourMenuItem } from '../StyledSchoolHourMenuItem';
import { StyledDay } from '../StyledDaySelection';
import { VisuallyHiddenInput } from '../../../Common/Input/VisuallyHiddenInput';
import { PlannedHomeworkEditOrCreate } from '../../../../types/my/homework/plannedHomeworkEditOrCreateBase';
import {
  NOTIFICATION_TYPE,
  useNotification,
} from '../../../../providers/NotificationContext';

type PlannedHomeworkProps = {
  selectedCourseBookEntryDay: Dayjs;
  plannedHomework: PlannedHomeworkEditOrCreate;
  activeSchedule: CourseSchedule;
  handlePlannedHomeworkChanged: (plannedHomework: PlannedHomeworkBase) => void;

  handlePlannedHomeworkDelete: (homeworkId: string) => void;
};

export const PlannedHomeworkEntryBase: FunctionComponent<
  PlannedHomeworkProps
> = ({
  plannedHomework,
  selectedCourseBookEntryDay,
  activeSchedule,
  handlePlannedHomeworkChanged,
  handlePlannedHomeworkDelete,
}) => {
  const { createNotification } = useNotification();

  const fileInputRef = useRef<HTMLInputElement>(null);

  const maxUploadedFilesCount = 3;

  const [updatedTitle, setUpdatedTitleValue] = useState(plannedHomework.title);

  const highlightedWeekDays = useMemo(() => {
    return activeSchedule.scheduleEntries.map((x) => x.dayOfWeek);
  }, [activeSchedule]);

  const handleDateChange = useCallback(
    (day: Dayjs | null) => {
      const updatedPlannedHomework = plannedHomework;

      if (day) {
        updatedPlannedHomework.plannedDate = day;

        handlePlannedHomeworkChanged(updatedPlannedHomework);
      }
    },
    [handlePlannedHomeworkChanged, plannedHomework],
  );

  const currentFileCount =
    plannedHomework.newFiles.length +
    (plannedHomework.existingFiles?.length ?? 0);

  const handleFileUpload = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const uploadedFiles = event.target.files;

      if (uploadedFiles) {
        const newFiles = Array.from(uploadedFiles);

        // Check for file size etc...

        if (
          plannedHomework.existingFiles?.some((x) =>
            newFiles.some((f) => f.name == x.fileName),
          )
        ) {
          createNotification(
            `A file with the same name already exists`,
            NOTIFICATION_TYPE.ERROR,
          );

          // Reset file input value
          fileInputRef.current!.value = '';

          return;
        }

        if (newFiles.length + currentFileCount <= maxUploadedFilesCount) {
          const updatedPlannedHomework = plannedHomework;

          updatedPlannedHomework.newFiles.push(...newFiles);
          handlePlannedHomeworkChanged(updatedPlannedHomework);
        } else {
          createNotification(
            `Uploaded to many files. Maximum files ${maxUploadedFilesCount}`,
            NOTIFICATION_TYPE.ERROR,
          );

          // Reset file input value
          fileInputRef.current!.value = '';
        }
      }
    },
    [
      createNotification,
      currentFileCount,
      handlePlannedHomeworkChanged,
      plannedHomework,
    ],
  );

  const handleHourChange = useCallback(
    (hour: number) => {
      const updatedPlannedHomework = plannedHomework;

      updatedPlannedHomework.plannedHour = hour;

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
          value={plannedHomework.plannedDate}
          onChange={(day) => handleDateChange(day)}
        />
        <FormControl sx={{ width: '40%' }}>
          <InputLabel id="hour-select-label">Hour</InputLabel>
          <Select
            id="hour-select"
            label="Hour"
            labelId="hour-select-label"
            value={plannedHomework.plannedHour}
            onChange={(hour) => handleHourChange(hour.target.value as number)}
          >
            {SchoolHours.map((hour) =>
              StyledSchoolHourMenuItem(
                activeSchedule,
                hour,
                plannedHomework.plannedDate,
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
        <Tooltip title="Upload homework file">
          <IconButton
            color="primary"
            component="label"
            disabled={currentFileCount === maxUploadedFilesCount}
            role={undefined}
            tabIndex={-1}
          >
            <VisuallyHiddenInput
              ref={fileInputRef}
              disabled={currentFileCount === maxUploadedFilesCount}
              type="file"
              multiple
              onChange={handleFileUpload}
            />
            <CloudUploadIcon />
          </IconButton>
        </Tooltip>
        <Tooltip title="Delete homework">
          <IconButton
            color="error"
            onClick={() =>
              handlePlannedHomeworkDelete(plannedHomework.homeworkId)
            }
          >
            <DeleteIcon />
          </IconButton>
        </Tooltip>
      </Stack>
    </Box>
  );
};
