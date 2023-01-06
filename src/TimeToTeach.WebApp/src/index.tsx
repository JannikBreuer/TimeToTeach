import { Box, CssBaseline } from '@mui/material';
import { QueryClient } from '@tanstack/react-query';
import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { grey } from '@mui/material/colors';

import { ThemeProvider } from './context/ThemeProvider';
import { Footer } from './components/Footer';
import { Header } from './components/Navigation/Header';
import { LandingPage } from './sites/Public/LandingPage';
import { SignIn } from './sites/Public/Authentication/SignIn';
import { SignUp } from './sites/Public/Authentication/SignUp';
import { AuthenticationProvider } from './context/AuthenticationContext';
import { ProtectedRoutes } from './components/ProtectedRoutes';
import { TesterPage } from './sites/My/Test';
import { routes } from './routes';
import { SideBar } from './components/Navigation/Sidebar';
import { TeacherLayout } from './components/Layouts/TeacherLayout';

const root = createRoot(document.getElementById('root') as HTMLElement);

// const queryClient = new QueryClient({
//   defaultOptions: {
//     queries: {
//       retry: false,
//       refetchOnWindowFocus: false,
//       staleTime: 60 * 15 * 1000,
//     },
//   },
// });

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <CssBaseline />
        <AuthenticationProvider>
          <Box
            sx={{
              height: '100vh',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <Header />
            <Box sx={{ display: 'flex', flexGrow: 1 }}>
              <Routes>
                <Route
                  element={<LandingPage />}
                  path={routes.public.root}
                  index
                />
                <Route element={<SignIn />} path={routes.public.signIn} />
                <Route element={<SignUp />} path={routes.public.signUp} />
                <Route element={<TeacherLayout />} path={routes.my.root}>
                  <Route
                    element={<ProtectedRoutes outlet={<TesterPage />} />}
                    path={routes.my.classes}
                  />
                </Route>
              </Routes>
            </Box>
            <Footer />
          </Box>
        </AuthenticationProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
