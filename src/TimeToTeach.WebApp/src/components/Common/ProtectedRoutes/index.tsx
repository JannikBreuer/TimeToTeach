import { Navigate, Outlet } from 'react-router-dom';

import { useAuthentication } from '../../../providers/AuthenticationContext';
import { routes } from '../../../routes';

export function ProtectedRoutes() {
  const { userProfile } = useAuthentication();

  return userProfile?.isAuthenticated ? (
    <Outlet />
  ) : (
    <Navigate to={`${routes.public.root}${routes.public.signIn}/`} />
  );
}
