import { Box } from '@mui/material';
import { Routes, Route, Navigate } from 'react-router-dom';

import { Footer } from './components/Common/Footer';
import { Header } from './components/Common/Navigation/Header';
import { LandingPage } from './pages/Public/LandingPage';
import { SignIn } from './pages/Public/Authentication/SignIn';
import { SignUp } from './pages/Public/Authentication/SignUp';
import { ProtectedRoutes } from './components/Common/ProtectedRoutes';
import { SubjectOverview } from './pages/My/SubjectOverview';
import { routes } from './routes';
import { MyLayout } from './components/Common/Layouts/MyLayout';
import { ClassDetail } from './pages/My/ClassDetail';

export const App = () => {
  return (
    <Box
      sx={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Header />
      <Box sx={{ display: 'flex', flexGrow: 1, width: '100%' }}>
        <Routes>
          <Route element={<LandingPage />} path={routes.public.root} index />
          <Route element={<SignIn />} path={routes.public.signIn} />
          <Route element={<SignUp />} path={routes.public.signUp} />
          {/* ---------------------------- My Section ------------------------------ */}
          <Route element={<MyLayout />} path={routes.my.root}>
            <Route element={<Navigate to={routes.my.subjects} />} index />
            <Route
              element={<ProtectedRoutes outlet={<SubjectOverview />} />}
              path={routes.my.subjects}
              index
            />
            <Route path={`${routes.my.subject.root}/:subjectName`}>
              {/* --------------------- Class Section ----------------------------- */}
              <Route path={`${routes.my.subject.class.root}/:className`}>
                <Route
                  element={<ClassDetail />}
                  path={routes.my.subject.class.details}
                  index
                />
              </Route>
            </Route>
          </Route>
        </Routes>
      </Box>
      <Footer />
    </Box>
  );
};
