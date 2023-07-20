import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { FunctionComponent, PropsWithChildren } from 'react';

export const DateProvider: FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  return (
    <LocalizationProvider adapterLocale="de-DE" dateAdapter={AdapterDayjs}>
      {children}
    </LocalizationProvider>
  );
};
