import { useMutation } from '@tanstack/react-query';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

import { routes } from '../../routes';
import * as authenticationApi from '../../services/authenticationService';
import { User } from '../../types/Public/user';

const signUp = async (userData: User) => {
  const response = authenticationApi.register(userData);

  const data = await response.catch((err) => {
    if (axios.isAxiosError(err)) {
      if (err.response && err.response.status == 409) {
        throw 'The email address you have entered is already registered. Please enter a different email address.';
      } else {
        throw 'Something went wrong';
      }
    }
  });

  return data;
};

export const useSignUp = () => {
  const nav = useNavigate();

  return useMutation<unknown, string, User>({
    mutationFn: signUp,
    onSuccess: () => {
      nav(`${routes.public.root}${routes.public.signIn}`);
    },
  });
};
