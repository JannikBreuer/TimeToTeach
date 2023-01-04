import { Box, CssBaseline } from '@mui/material';
import { QueryClient } from '@tanstack/react-query';
import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import { ThemeProvider } from './components/context/ThemeProvider';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Home } from './sites/Home';
import { Login } from './sites/Authentication/Login';
import { SignUp } from './sites/Authentication/SignUp';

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
        <Box
          className="wrapper"
          sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}
        >
          <Header />
          <Box component="main">
            <Routes>
              <Route element={<Home />} path="/" index />
              <Route element={<Login />} path="/Login" />
              <Route element={<SignUp />} path="/SignUp" />
            </Routes>
          </Box>
          <Footer />
        </Box>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
