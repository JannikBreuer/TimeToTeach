import { httpClient } from '../../httpClient';
import { UserProfile } from '../../types/user';

const authenticationUrl = '/authentication';

export function login(email: string, password: string) {
  return httpClient.post<UserProfile>(`${authenticationUrl}/login`, {
    email,
    password,
  });
}

export function register(email: string, password: string) {
  return httpClient.post<UserProfile>(`${authenticationUrl}/register`, {
    email,
    password,
  });
}

export function signOut() {
  return httpClient.post(`${authenticationUrl}/signOut`);
}
