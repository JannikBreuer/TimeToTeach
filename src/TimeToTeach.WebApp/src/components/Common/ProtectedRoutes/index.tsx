import { Navigate } from 'react-router-dom';

import { useAuthentication } from '../../../providers/AuthenticationContext';
import { routes } from '../../../routes';

type ProtectedRoutesProps = {
  outlet: JSX.Element;
};

export function ProtectedRoutes({ outlet }: ProtectedRoutesProps) {
  const { userProfile } = useAuthentication();

  return userProfile?.isAuthenticated ? (
    outlet
  ) : (
    <Navigate to={`${routes.public.root}/${routes.public.signIn}`} />
  );
}
