import { Typography } from '@mui/material';
import {
  LocalizationProvider,
  DatePicker as MuiDatePicker,
} from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { Dayjs } from 'dayjs';
import { FunctionComponent } from 'react';

type DatePickerProps = {
  label: string;
  maxDate?: Dayjs;
  defaultValue?: Dayjs;
};

export const DatePicker: FunctionComponent<DatePickerProps> = ({
  label,
  maxDate,
  defaultValue,
}) => {
  return (
    <LocalizationProvider adapterLocale="de-DE" dateAdapter={AdapterDayjs}>
      <Typography variant="inputLabel">{label}</Typography>
      <MuiDatePicker defaultValue={defaultValue} maxDate={maxDate} />
    </LocalizationProvider>
  );
};
