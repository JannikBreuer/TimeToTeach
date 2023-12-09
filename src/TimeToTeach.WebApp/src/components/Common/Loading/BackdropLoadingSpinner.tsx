import { Backdrop, CircularProgress } from '@mui/material';
import { FunctionComponent } from 'react';

type BackdropLoadingSpinnerProps = {
  isLoading: boolean;
};

export const BackdropLoadingSpinner: FunctionComponent<
  BackdropLoadingSpinnerProps
> = ({ isLoading }) => {
  return (
    <Backdrop open={isLoading}>
      <CircularProgress />
    </Backdrop>
  );
};
