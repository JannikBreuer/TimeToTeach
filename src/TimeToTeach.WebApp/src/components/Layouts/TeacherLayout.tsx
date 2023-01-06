import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';

import { SideBar } from '../Navigation/Sidebar';

export const TeacherLayout = () => {
  return (
    <>
      <Box sx={{ display: 'flex' }}>
        <SideBar />
      </Box>
      <Box sx={{ flexGrow: 1 }}>
        <Outlet />
      </Box>
    </>
  );
};
