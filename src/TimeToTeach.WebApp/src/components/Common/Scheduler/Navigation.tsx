import { Stack, IconButton, Button, Popover, Box } from '@mui/material';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import SettingsIcon from '@mui/icons-material/Settings';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import dayjs, { Dayjs } from 'dayjs';
import { useState } from 'react';
import { DateCalendar } from '@mui/x-date-pickers';
import { useNavigate } from 'react-router-dom';

import { DateProvider } from '../Date/DateProvider';
import { routes } from '../../../routes';
import { useCourse } from '../../../providers/CourseContext';

import { useScheduler } from './SchedulerContext';

export const Navigation = () => {
  const { weekDays, onSelectDate, onSelectNextWeek, onSelectPreviousWeek } =
    useScheduler();

  const nav = useNavigate();

  const { currentCourse } = useCourse();

  const [anchorButtonEl, setAnchorButtonEl] =
    useState<HTMLButtonElement | null>(null);

  const handlePrev = () => {
    onSelectPreviousWeek();
  };
  const handleNext = () => {
    onSelectNextWeek();
  };

  const handleClosePopOver = () => {
    setAnchorButtonEl(null);
  };

  const handlePickDate = (e: Dayjs | null) => {
    onSelectDate(e || dayjs());
    handleClosePopOver();
  };

  const handleOpenPicker = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorButtonEl(event.currentTarget);
  };

  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
      <Stack direction="row">
        <IconButton onClick={handlePrev}>
          <ArrowBackIosIcon />
        </IconButton>
        <Button onClick={handleOpenPicker}>{`${weekDays[0].format(
          'DD-MMM',
        )}-${weekDays[weekDays.length - 1].format('DD-MMM')}`}</Button>
        <Popover
          anchorEl={anchorButtonEl}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'left',
          }}
          open={Boolean(anchorButtonEl)}
          onClose={handleClosePopOver}
        >
          <DateProvider>
            <DateCalendar
              openTo="day"
              value={weekDays[0]}
              views={['month', 'day']}
              onChange={handlePickDate}
            />
          </DateProvider>
        </Popover>
        <IconButton onClick={handleNext}>
          <ArrowForwardIosIcon />
        </IconButton>
      </Stack>
      <Stack direction="row" spacing={1}>
        <Button
          startIcon={<SettingsIcon />}
          variant="contained"
          onClick={() =>
            nav(
              `${routes.my.root}/${routes.my.course.getRootUrl(
                currentCourse.id,
              )}/${routes.my.course.scheduleConfiguration}`,
            )
          }
        >
          Schedule
        </Button>
        <Button
          variant="contained"
          onClick={() => {
            onSelectDate(dayjs());
          }}
        >
          Today
        </Button>
      </Stack>
    </Box>
  );
};
