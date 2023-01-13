import { Typography } from '@mui/material';
import { FunctionComponent } from 'react';

type ContentLoadingErrorProps = {
  errorMessage: string;
};

export const ContentLoadingError: FunctionComponent<
  ContentLoadingErrorProps
> = ({ errorMessage }) => {
  return <Typography>{errorMessage}</Typography>;
};
