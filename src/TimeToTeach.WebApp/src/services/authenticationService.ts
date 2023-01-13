import { AxiosRequestConfig } from 'axios';

import { httpClient } from '../httpClient';
import { User, UserProfile } from '../types/public/user';

const authenticationBaseUrl = '/authentication';

export function login(user: User) {
  return httpClient.post<UserProfile>(`${authenticationBaseUrl}/login`, {
    ...user,
  });
}

export function register(user: User) {
  return httpClient.post<UserProfile>(`${authenticationBaseUrl}/register`, {
    ...user,
  });
}

export function signOut() {
  return httpClient.post(`${authenticationBaseUrl}/signOut`);
}

export function getProfile(options?: AxiosRequestConfig) {
  return httpClient.get<UserProfile>(
    `${authenticationBaseUrl}/profile`,
    options,
  );
}
