import {
  createContext,
  FunctionComponent,
  PropsWithChildren,
  useContext,
} from 'react';
import { Typography } from '@mui/material';

import { useProfile } from '../hooks/queries/useProfile';
import { UserProfile } from '../types/public/user';
import { BackdropLoadingSpinner } from '../components/Common/Loading/BackdropLoadingSpinner';

const defaultProfile: UserProfile = {
  isAuthenticated: false,
  email: '',
};

type AuthenticationContextProps = {
  userProfile: UserProfile | null;
};

export const AuthenticationContext = createContext<AuthenticationContextProps>({
  userProfile: null,
});

export function useAuthentication(): AuthenticationContextProps {
  const ctx = useContext(AuthenticationContext);

  if (ctx == null) {
    throw new Error(
      'Cannot use authentication outside of AuthenticationProvider',
    );
  }

  return ctx;
}

export const AuthenticationProvider: FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const { data, isPending, isError } = useProfile();

  return (
    <AuthenticationContext.Provider
      value={{ userProfile: (data as UserProfile) ?? defaultProfile }}
    >
      {isError && (
        <Typography>Something went wrong while loading the profile</Typography>
      )}

      {isPending ? <BackdropLoadingSpinner isLoading /> : children}
    </AuthenticationContext.Provider>
  );
};
