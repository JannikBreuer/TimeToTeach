import { httpClient } from '../httpClient';
import { User, UserProfile } from '../types/Public/user';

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

export function getProfile() {
  return httpClient.get<UserProfile>(`${authenticationBaseUrl}/profile`);
}
