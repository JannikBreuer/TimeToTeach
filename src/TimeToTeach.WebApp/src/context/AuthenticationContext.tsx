import {
  createContext,
  FunctionComponent,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { routes } from '../routes';
import * as authenticationApi from '../services/authentication/authenticationService';
import { User, UserProfile } from '../types/user';

export type AuthenticationContextProps = {
  userProfile: UserProfile | null;
  isLoading: boolean;
  hasError: boolean;
  authenticate: (user: User) => void;
  signOut: () => void;
  signUp: (user: User) => void;
};

export const AuthenticationContext = createContext<AuthenticationContextProps>({
  userProfile: null,
  isLoading: false,
  hasError: false,
  authenticate: () => {
    // Will be set in component.
  },
  signOut: () => {
    // Will be set in component.
  },
  signUp: () => {
    // Will be set in component.
  },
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
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [hasError, setHasError] = useState<boolean>(false);
  const [loadingInitial, setLoadingInitial] = useState<boolean>(true);

  const location = useLocation();

  useEffect(() => {
    authenticationApi
      .getProfile()
      .then((response) => {
        setUserProfile(response.data);
      })
      .finally(() => setLoadingInitial(false));
  }, []);

  useEffect(() => {
    if (hasError) setHasError(false);
    // We do not have to include error here, since we only want to watch out for the pathname.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  const nav = useNavigate();

  const authenticate = useCallback(
    (user: User) => {
      setIsLoading(true);
      authenticationApi
        .login(user)
        .then(() => {
          setUserProfile({ email: user.email, isAuthenticated: true });
          nav('/Test');
        })
        .catch(() => setHasError(true))
        .finally(() => {
          setIsLoading(false);
        });

      // Send request to backend
    },
    [nav],
  );

  const signOut = useCallback(() => {
    authenticationApi.signOut();

    setUserProfile(null);
    nav(routes.public.root);
  }, [nav]);

  const signUp = useCallback(
    (user: User) => {
      setIsLoading(true);
      authenticationApi
        .register(user)
        .then(() => {
          nav(routes.public.signIn);
        })
        .catch(() => {
          setHasError(true);
        })
        .finally(() => {
          setIsLoading(false);
        });
    },
    [nav],
  );

  const value = useMemo(
    () => ({
      userProfile,
      isLoading,
      authenticate,
      signOut,
      signUp,
      hasError,
    }),
    [authenticate, isLoading, signOut, userProfile, hasError, signUp],
  );

  return (
    <AuthenticationContext.Provider value={value}>
      {!loadingInitial && children}
    </AuthenticationContext.Provider>
  );
};
