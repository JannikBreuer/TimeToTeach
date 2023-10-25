import { Box, Stack, SxProps } from '@mui/material';
import { FunctionComponent, useState } from 'react';
import { Dayjs } from 'dayjs';

import { DatePicker } from '../Picker/DatePicker';

export type DateRange = {
  startDate: Dayjs;
  endDate: Dayjs;
};

type DateRangePickerProps = {
  defaultValue: DateRange;
  onDateRangeChange: (selectedRange: DateRange) => void;

  startDateLabelText?: string;
  endDateLabelText?: string;

  startDateOuterLabelText?: string;
  endDateOuterLabelText?: string;

  minStartDate?: Dayjs;
  maxEndDate?: Dayjs;

  outerBoxSx?: SxProps;
};

export const DateRangePicker: FunctionComponent<DateRangePickerProps> = ({
  defaultValue,
  onDateRangeChange,
  startDateLabelText = 'from',
  endDateLabelText = 'to',
  maxEndDate,
  minStartDate,
  outerBoxSx,
}) => {
  const [startDate, setStartDate] = useState<Dayjs>(defaultValue.startDate);
  const [endDate, setEndDate] = useState<Dayjs>(defaultValue.endDate);

  const handleStartDateChange = (date: Dayjs | null) => {
    if (date) {
      setStartDate(date);

      onDateRangeChange({ startDate: date, endDate });
    }
  };

  const handleEndDateChange = (date: Dayjs | null) => {
    if (date) {
      setEndDate(date);

      onDateRangeChange({ startDate, endDate: date });
    }
  };

  return (
    <Box sx={outerBoxSx}>
      <Stack direction="row" spacing={1}>
        <DatePicker
          defaultValue={startDate}
          label={startDateLabelText}
          maxDate={endDate}
          minDate={minStartDate}
          sx={{ mr: 2 }}
          onChange={handleStartDateChange}
        />
        <DatePicker
          defaultValue={endDate}
          label={endDateLabelText}
          maxDate={maxEndDate}
          minDate={startDate}
          onChange={handleEndDateChange}
        />
      </Stack>
    </Box>
  );
};
