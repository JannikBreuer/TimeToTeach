import { Box } from '@mui/material';
import { FunctionComponent } from 'react';

type GridBoxWithCenteredContentProps = {
  text?: string;
  isClickable: boolean;
};

export const GridBoxWithCenteredContent: FunctionComponent<
  GridBoxWithCenteredContentProps
> = ({ text, isClickable }) => {
  return (
    <Box
      sx={{
        textAlign: 'center',
        width: '100%',
        height: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        cursor: isClickable ? 'pointer' : 'default',
      }}
    >
      {text ? text : '-'}
    </Box>
  );
};
