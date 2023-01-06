import { httpClient } from '../../httpClient';
import { User, UserProfile } from '../../types/user';

const authenticationUrl = '/authentication';

export function login(user: User) {
  return httpClient.post<UserProfile>(`${authenticationUrl}/login`, {
    ...user,
  });
}

export function register(user: User) {
  return httpClient.post<UserProfile>(`${authenticationUrl}/register`, {
    user,
  });
}

export function signOut() {
  return httpClient.post(`${authenticationUrl}/signOut`);
}

export function getProfile() {
  return httpClient.get<UserProfile>(`${authenticationUrl}/profile`);
}
