import {
  createContext,
  FunctionComponent,
  PropsWithChildren,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useLocation } from 'react-router-dom';

import { useProfile } from '../hooks/queries/useProfile';
import { UserProfile } from '../types/public/user';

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
  const { data, isLoading } = useProfile();

  return (
    <AuthenticationContext.Provider
      value={{ userProfile: (data as UserProfile) ?? defaultProfile }}
    >
      {!isLoading && children}
    </AuthenticationContext.Provider>
  );
};
