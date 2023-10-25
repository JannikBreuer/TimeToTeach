import { Stack, Typography } from '@mui/material';
import {
  DatePickerProps,
  DatePicker as MuiDatePicker,
} from '@mui/x-date-pickers';
import { Dayjs } from 'dayjs';
import { FunctionComponent } from 'react';

import { DateProvider } from '../Date/DateProvider';

type TimeToTeachDatePickerProps = DatePickerProps<Dayjs> & {
  outerLabel?: string;
};

export const DatePicker: FunctionComponent<TimeToTeachDatePickerProps> = ({
  outerLabel: label,
  ...props
}) => {
  return (
    <DateProvider>
      {label ? (
        <Stack direction="column" spacing={2}>
          <Typography variant="inputLabel">{label}</Typography>
          <MuiDatePicker {...props} />
        </Stack>
      ) : (
        <MuiDatePicker {...props} />
      )}
    </DateProvider>
  );
};
