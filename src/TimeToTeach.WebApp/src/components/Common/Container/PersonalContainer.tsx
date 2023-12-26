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
    <Box
      className="personal-container"
      sx={{ height: '100%', display: 'flex', flexDirection: 'column', ...sx }}
    >
      <Box>
        <Typography
          align="center"
          sx={{ mb: 1, color: 'primary.dark' }}
          variant="h3"
        >
          {title}
        </Typography>
      </Box>
      {children}
    </Box>
  );
};
