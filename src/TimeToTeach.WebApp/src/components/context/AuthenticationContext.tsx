import {
  createContext,
  FunctionComponent,
  PropsWithChildren,
  useContext,
  useState,
} from 'react';

import { login } from '../../services/authentication/authenticationService';

type User = {
  email: string;
};

export type AuthenticationContextProps = {
  user: User | null;
  isAuthenticated: boolean;
  authenticate: (email: string, password: string) => void;
  logout: () => void;
};

export const AuthenticationContext = createContext<AuthenticationContextProps>({
  user: null,
  isAuthenticated: false,
  authenticate: () => {
    // Will be set in component.
  },
  logout: () => {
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
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  const authenticate = (email: string, password: string) => {
    login(email, password);

    setUser({
      email,
    });

    // Send request to backend

    setIsAuthenticated(true);
  };

  const logout = () => {
    // call api and logout

    setUser(null);
    setIsAuthenticated(false);
  };

  const value: AuthenticationContextProps = {
    isAuthenticated,
    user,
    authenticate,
    logout,
  };

  return (
    <AuthenticationContext.Provider value={value}>
      {children}
    </AuthenticationContext.Provider>
  );
};
