import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';

import { ContentContainer } from '../Container/ContentContainer';
import { SideBar } from '../Navigation/Sidebar';

export const MyLayout = () => {
  return (
    <>
      <Box sx={{ display: 'flex' }}>
        <SideBar />
      </Box>
      <Box sx={{ flexGrow: 1 }}>
        <ContentContainer>
          <Outlet />
        </ContentContainer>
      </Box>
    </>
  );
};
