import { Box } from '@mui/material';

export const Scheduler = () => {
  const daysCount = 7;

  return (
    <Box
      sx={{ display: 'grid', gridTemplateColumns: `repeat(${daysCount}, 1fr)` }}
    />
  );
};
