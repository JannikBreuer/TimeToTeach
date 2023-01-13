import { QueryFunction, useQuery } from '@tanstack/react-query';

import * as authenticationApi from '../../services/authenticationService';
import { UserProfile } from '../../types/public/user';

const fetchProfile: QueryFunction<UserProfile> = async ({ signal }) => {
  const { data } = await authenticationApi.getProfile({ signal });

  return data;
};

export const useProfile = () => {
  return useQuery(['profile'], fetchProfile);
};
