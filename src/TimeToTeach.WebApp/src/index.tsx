import { CssBaseline } from '@mui/material';
import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { extend } from 'dayjs';
import utc from 'dayjs/plugin/utc';
import isSameOrBeforeModule from 'dayjs/plugin/isSameOrBefore';
import isSameOrAfterModule from 'dayjs/plugin/isSameOrAfter';
import weekOfYear from 'dayjs/plugin/weekOfYear';
import isToday from 'dayjs/plugin/isToday';

import { ThemeProvider } from './providers/ThemeProvider';
import { AuthenticationProvider } from './providers/AuthenticationContext';
import { App } from './app';
import { DialogProvider } from './providers/DialogContext';
import { NotificationProvider } from './providers/NotificationContext';

const root = createRoot(document.getElementById('root') as HTMLElement);

extend(utc);

extend(isSameOrBeforeModule);

extend(isSameOrAfterModule);

extend(isToday);

extend(weekOfYear);

extend((_, c) => {
  c.prototype.formatDateOnly = function () {
    return this.format('YYYY-MM-DD');
  };
});

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
      staleTime: 60 * 15 * 1000,
    },
  },
});

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <QueryClientProvider client={queryClient}>
          <ReactQueryDevtools initialIsOpen />
          <CssBaseline />
          <AuthenticationProvider>
            <NotificationProvider>
              <DialogProvider>
                <App />
              </DialogProvider>
            </NotificationProvider>
          </AuthenticationProvider>
        </QueryClientProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
