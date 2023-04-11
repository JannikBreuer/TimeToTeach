import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';

import { CourseSideBar } from '../Navigation/CourseSideBar';
import { CourseProvider } from '../../../providers/CourseContext';

export const CourseLayout = () => {
  return (
    <CourseProvider>
      <Box sx={{ display: 'flex' }}>
        <CourseSideBar />
      </Box>
      <Box sx={{ flexGrow: 1, marginY: 5, marginX: 3 }}>
        <Box sx={{ height: '100%' }}>
          <Outlet />
        </Box>
      </Box>
    </CourseProvider>
  );
};
