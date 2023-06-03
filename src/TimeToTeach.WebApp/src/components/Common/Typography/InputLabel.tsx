import { Typography } from '@mui/material';
import { FunctionComponent } from 'react';

type InputLabelProps = {
  text: string;
};

export const InputLabel: FunctionComponent<InputLabelProps> = ({ text }) => {
  return <Typography sx={{ fontWeight: '500' }}>{text}</Typography>;
};
