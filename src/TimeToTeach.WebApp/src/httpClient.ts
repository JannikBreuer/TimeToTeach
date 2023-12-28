import axios from 'axios';
import dayjs from 'dayjs';

import {
  NotificationContextProps,
  NOTIFICATION_TYPE,
} from './providers/NotificationContext';

// todo: Find a better way of providing a base url via env files or so.
export const httpClient = axios.create({
  withCredentials: true,
  baseURL: 'https://localhost:44320/api',
  timeout: 10000,
});

function isIsoDateString(value: any): boolean {
  return value && typeof value === 'string' && dayjs(value).isValid();
}

export function handleDates(body: any) {
  if (body === null || body === undefined || typeof body !== 'object')
    return body;

  for (const key of Object.keys(body)) {
    const value = body[key];

    // Not sure if this is the best way to identify a date
    if (
      (key.includes('Date') ||
        key.includes('date') ||
        key.includes('createdAt')) &&
      isIsoDateString(value)
    ) {
      body[key] = dayjs(value);
    } else if (typeof value === 'object') handleDates(value);
  }
}

export const attachAxiosInterceptors = (
  createNotification: NotificationContextProps['createNotification'],
) => {
  httpClient.interceptors.response.use((originalResponse) => {
    handleDates(originalResponse.data);

    return originalResponse;
  });

  httpClient.interceptors.response.use(
    (response) => response,
    (error) => {
      if (!axios.isAxiosError(error)) {
        return;
      }

      const { response, message, code } = error;

      if (code === 'ERR_CANCELED') {
        // aborted in useEffect cleanup
        return Promise.resolve({ status: 499 });
      }

      // use standard error message when the request did not complete
      if (!response) {
        console.error(message || 'Network error');

        return Promise.reject(error);
      }

      switch (response.status) {
        case 400: {
          createNotification(message, NOTIFICATION_TYPE.ERROR);
          break;
        }
        case 401:
          {
            console.log('unauthorized');
          }
          break;
        case 409: {
          console.log('conflict happend');
        }
      }

      return Promise.reject(error);
    },
  );
};
