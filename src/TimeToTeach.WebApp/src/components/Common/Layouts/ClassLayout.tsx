import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';

import { ClassSideBar } from '../Navigation/ClassSideBar';

export const ClassLayout = () => {
  return (
    <>
      <Box sx={{ display: 'flex' }}>
        <ClassSideBar />
      </Box>
      <Box sx={{ flexGrow: 1, marginY: 5, marginX: 3 }}>
        <Box sx={{ height: '100%' }}>
          <Outlet />
        </Box>
      </Box>
    </>
  );
};
