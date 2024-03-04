import { useMutation, useQueryClient } from '@tanstack/react-query';
import { isAxiosError, AxiosResponse } from 'axios';
import { useNavigate } from 'react-router-dom';

import { routes } from '../../routes';
import * as authenticationApi from '../../services/authenticationService';
import { User, UserProfile } from '../../types/public/user';

const signIn = async (userData: User) => {
  const response = authenticationApi.login(userData);

  const data = await response.catch((err) => {
    if (isAxiosError(err)) {
      if (err.response && err.response.status == 401) {
        throw 'The entered email address or password is incorrect.';
      } else {
        throw 'Something went wrong';
      }
    }
  });

  return data;
};

export const useSignIn = () => {
  const queryClient = useQueryClient();
  const nav = useNavigate();

  return useMutation<unknown, string, User>({
    mutationFn: signIn,
    onSuccess: (data) => {
      queryClient.setQueryData(
        ['profile'],
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (data as AxiosResponse<UserProfile, any>).data,
      );

      nav(
        `${routes.my.root}/${routes.my.personal.root}/${routes.my.personal.subjects}`,
      );
    },
  });
};
