import {
  createContext,
  FunctionComponent,
  PropsWithChildren,
  useContext,
  useMemo,
  useState,
} from 'react';

import { NotificationBar } from '../components/Common/NotificationBar';
import { attachAxiosInterceptors } from '../httpClient';

export enum NOTIFICATION_TYPE {
  ERROR = 'ERROR',
  UNKNOWN_ERROR = 'UNKNOWN_ERROR',
  WARNING = 'WARNING',
  INFO = 'INFO',
  SUCCESS = 'SUCCESS',
}

export type Notification = {
  message: string;
  type: NOTIFICATION_TYPE;
};

export type NotificationContextProps = {
  createNotification: (message: string, type: NOTIFICATION_TYPE) => void;
  clearNotification: () => void;
};

export const NotificationContext = createContext<NotificationContextProps>({
  createNotification: () => ({}),
  clearNotification: () => ({}),
});

export function useNotification(): NotificationContextProps {
  const ctx = useContext(NotificationContext);

  if (ctx == null) {
    throw new Error(
      'Cannot use a notification context outside of DialogProvider',
    );
  }

  return ctx;
}

export const NotificationProvider: FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const [notification, setNotification] = useState<Notification | null>(null);

  const createNotification = (message: string, type: NOTIFICATION_TYPE) => {
    setNotification({ message, type });
  };

  const clearNotification = () => {
    setNotification(null);
  };

  // We have to register the Axios Interceptors here because in the "attachAxiosInterceptors"
  // method, we are not able to call hooks because it is not a tsx component.
  useMemo(() => attachAxiosInterceptors(createNotification), []);

  return (
    <NotificationContext.Provider
      value={{ createNotification, clearNotification }}
    >
      <NotificationBar notification={notification} />
      {children}
    </NotificationContext.Provider>
  );
};
