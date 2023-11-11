import {
  Backdrop,
  Box,
  Card,
  CircularProgress,
  Stack,
  Switch,
  Typography,
} from '@mui/material';
import { useState } from 'react';
import dayjs, { Dayjs } from 'dayjs';

import { PersonalContainer } from '../../../components/Common/Container/PersonalContainer';
import { DatePicker } from '../../../components/Common/Picker/DatePicker';
import { WeeklySchedulerConfigurator } from '../../../components/Common/Scheduler/WeeklySchedulerConfigurator';
import { useSchedule } from '../../../hooks/queries/Schedule/useSchedule';
import { useCourse } from '../../../providers/CourseContext';
import { ContentLoadingError } from '../../../components/Common/Error/ContentLoadingError';
import { useUpdateScheduleStartDate } from '../../../hooks/mutation/Schedule/useUpdateScheduleStartDate';

export const ScheduleConfiguration = () => {
  const [multiWeeklyChecked, setMultiWeeklyChecked] = useState<boolean>(false);

  const { currentCourse } = useCourse();

  const {
    data: schedule,
    isLoading: isLoadingSchedule,
    isError: isErrorLoadingSchedule,
  } = useSchedule(currentCourse.id, multiWeeklyChecked); // Todo: Get configured days for week and display them

  const { mutate: updateScheduleDate, isLoading: isUpdatingStartDate } =
    useUpdateScheduleStartDate();

  const handleStartDateChange = (newDate: Dayjs | null) => {
    if (newDate) {
      updateScheduleDate({
        newStartDate: newDate,
        courseId: currentCourse.id,
        scheduleId: schedule!.id,
      });
    }
  };

  if (isErrorLoadingSchedule) {
    return <ContentLoadingError errorMessage="Something went wrong" />;
  }

  return (
    <PersonalContainer title="Configure Schedule">
      <Card sx={{ flexGrow: 2, mt: 2 }}>
        <Box m={2}>
          <Stack direction="column" spacing={1}>
            <Typography sx={{ fontWeight: 'bold' }} variant="body1">
              Start Date:
            </Typography>
            <DatePicker
              value={schedule?.startDate ?? dayjs()}
              onChange={handleStartDateChange}
            />
          </Stack>
          <Box sx={{ mt: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
              <Stack alignItems="center" direction="row" spacing={1}>
                <Typography>Weekly</Typography>
                <Switch
                  checked={multiWeeklyChecked}
                  onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                    // Todo: Maybe disable the switch if one configuration is added
                    setMultiWeeklyChecked(event.target.checked)
                  }
                />
                <Typography>Multiy Week</Typography>
              </Stack>
            </Box>
            {!isLoadingSchedule &&
              (multiWeeklyChecked ? (
                <Box />
              ) : (
                <WeeklySchedulerConfigurator schedule={schedule} />
              ))}
          </Box>
        </Box>
      </Card>
      <Backdrop open={isLoadingSchedule || isUpdatingStartDate}>
        <CircularProgress />
      </Backdrop>
    </PersonalContainer>
  );
};
