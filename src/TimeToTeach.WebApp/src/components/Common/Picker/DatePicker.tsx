import { Typography } from '@mui/material';
import {
  DatePickerProps,
  LocalizationProvider,
  DatePicker as MuiDatePicker,
} from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { Dayjs } from 'dayjs';
import { FunctionComponent } from 'react';

type TimeToTeachDatePickerProps = DatePickerProps<Dayjs> & {
  outerLabel?: string;
};

export const DatePicker: FunctionComponent<TimeToTeachDatePickerProps> = ({
  outerLabel: label,
  ...props
}) => {
  return (
    <LocalizationProvider adapterLocale="de-DE" dateAdapter={AdapterDayjs}>
      <Typography variant="inputLabel">{label}</Typography>
      <MuiDatePicker {...props} />
    </LocalizationProvider>
  );
};
