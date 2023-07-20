import { Stack, IconButton, Button, Popover, Box } from '@mui/material';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import dayjs, { Dayjs } from 'dayjs';
import { useState } from 'react';
import { DateCalendar } from '@mui/x-date-pickers';

import { DateProvider } from '../Date/DateProvider';

import { useScheduler } from './SchedulerContext';

// Todo: Find a better way to save scheduler props. Maybe use a context for this.
export const Navigation = () => {
  const { weekDays, onSelectDate, onSelectNextWeek, onSelectPreviousWeek } =
    useScheduler();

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
      <Box>
        <Button
          onClick={() => {
            onSelectDate(dayjs());
          }}
        >
          Today
        </Button>
      </Box>
    </Box>
  );
};
