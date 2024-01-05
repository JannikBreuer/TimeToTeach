import { QueryFunction, useQuery } from '@tanstack/react-query';

import * as authenticationApi from '../../services/authenticationService';
import { UserProfile } from '../../types/Public/user';

const fetchProfile: QueryFunction<UserProfile> = async () => {
  const { data } = await authenticationApi.getProfile();

  return data;
};

export const useProfile = () => {
  return useQuery(['profile'], fetchProfile);
};
