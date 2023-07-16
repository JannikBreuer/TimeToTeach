import { Box, SxProps, Typography } from '@mui/material';
import { FunctionComponent, PropsWithChildren } from 'react';

export type PersonalContainerProps = {
  title: string;
  sx?: SxProps;
};

export const PersonalContainer: FunctionComponent<
  PropsWithChildren<PersonalContainerProps>
> = ({ title, sx, children }) => {
  return (
    <Box className="test" sx={{ height: '100%', ...sx }}>
      <Typography
        align="center"
        sx={{ mb: 1, color: 'primary.dark' }}
        variant="h3"
      >
        {title}
      </Typography>
      {children}
    </Box>
  );
};
