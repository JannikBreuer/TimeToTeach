import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';

import { ContentContainer } from '../Container/ContentContainer';
import { ClassSideBar } from '../Navigation/ClassSideBar';

export const ClassLayout = () => {
  return (
    <>
      <Box sx={{ display: 'flex' }}>
        <ClassSideBar />
      </Box>
      <Box sx={{ flexGrow: 1 }}>
        <ContentContainer>
          <Outlet />
        </ContentContainer>
      </Box>
    </>
  );
};
