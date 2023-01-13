import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';

import { routes } from '../../routes';
import * as authenticationApi from '../../services/authenticationService';

const signOut = async () => {
  await authenticationApi.signOut();
};

export const useSignOut = () => {
  const queryClient = useQueryClient();
  const nav = useNavigate();

  return useMutation<unknown, unknown, void>({
    mutationFn: signOut,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] });

      nav(`${routes.public.root}${routes.public.signIn}`);
    },
  });
};
