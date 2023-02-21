import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';

import { PersonalSideBar } from '../Navigation/PersonalSideBar';

export const PersonalLayout = () => {
  return (
    <>
      <Box sx={{ display: 'flex' }}>
        <PersonalSideBar />
      </Box>
      <Box sx={{ flexGrow: 1, marginY: 5, marginX: 3 }}>
        <Box sx={{ height: '100%' }}>
          <Outlet />
        </Box>
      </Box>
    </>
  );
};
