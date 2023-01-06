import { blue } from '@mui/material/colors';
import { Box, Link, AppBar, Toolbar } from '@mui/material';

import { routes } from '../../routes';
import { useAuthentication } from '../../context/AuthenticationContext';

export const Header = () => {
  const { userProfile, signOut } = useAuthentication();

  return (
    <AppBar
      sx={{ backgroundColor: blue[900], display: 'flex', position: 'relative' }}
    >
      <Toolbar>
        <Box sx={{ flexGrow: 1, display: { sm: 'flex' } }}>
          <Link href="/" sx={{ fontWeight: 'bold' }}>
            Time2Teach
          </Link>
        </Box>
        <Box sx={{ display: 'grid', gridAutoFlow: 'column', gap: 3 }}>
          {userProfile?.isAuthenticated ? (
            <>
              <Link component="button" onClick={signOut}>
                Sign Out
              </Link>
            </>
          ) : (
            <>
              <Link href={routes.public.signUp}>Sign Up</Link>
              <Link href={routes.public.signIn}>Sign In</Link>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};
