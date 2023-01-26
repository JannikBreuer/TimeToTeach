import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';

import { ContentContainer } from '../Container/ContentContainer';
import { PersonalSideBar } from '../Navigation/PersonalSideBar';

export const PersonalLayout = () => {
  return (
    <>
      <Box sx={{ display: 'flex' }}>
        <PersonalSideBar />
      </Box>
      <Box sx={{ flexGrow: 1 }}>
        <ContentContainer>
          <Outlet />
        </ContentContainer>
      </Box>
    </>
  );
};
