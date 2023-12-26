import {
  Box,
  Link,
  AppBar,
  Toolbar,
  Backdrop,
  CircularProgress,
} from '@mui/material';

import { routes } from '../../../routes';
import { useAuthentication } from '../../../providers/AuthenticationContext';
import { useSignOut } from '../../../hooks/mutation/useSignOut';
import { BackdropLoadingSpinner } from '../Loading/BackdropLoadingSpinner';

export const Header = () => {
  const { userProfile } = useAuthentication();

  const { mutate: signOut, isLoading } = useSignOut();

  return (
    <>
      <AppBar
        sx={{
          backgroundColor: 'primary.dark',
          display: 'flex',
          position: 'relative',
        }}
      >
        <Toolbar>
          <Box sx={{ flexGrow: 1, display: { sm: 'flex' } }}>
            <Link
              href={
                userProfile?.isAuthenticated
                  ? routes.my.root
                  : routes.public.root
              }
              sx={{ fontWeight: 'bold' }}
            >
              TimeToTeach
            </Link>
          </Box>
          <Box sx={{ display: 'grid', gridAutoFlow: 'column', gap: 3 }}>
            {userProfile?.isAuthenticated ? (
              <>
                <Link
                  component="button"
                  onClick={() => {
                    signOut();
                  }}
                >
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
      <BackdropLoadingSpinner isLoading={isLoading} />
    </>
  );
};
