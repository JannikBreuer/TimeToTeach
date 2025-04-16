import { CssBaseline } from '@mui/material';
import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

import { ThemeProvider } from './providers/ThemeProvider';
import { AuthenticationProvider } from './providers/AuthenticationContext';
import { App } from './app';
import { DialogProvider } from './providers/DialogContext';
import { NotificationProvider } from './providers/NotificationContext';
import { configureDayjs } from './helpers/dayjshelper';

import './styles.css';

configureDayjs();

console.log('hello');

const root = createRoot(document.getElementById('root') as HTMLElement);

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

