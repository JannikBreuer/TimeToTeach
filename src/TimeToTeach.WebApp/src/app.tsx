import { Box } from '@mui/material';
import { Routes, Route, Navigate } from 'react-router-dom';

import { Footer } from './components/Common/Footer';
import { Header } from './components/Common/Navigation/Header';
import { LandingPage } from './pages/Public/LandingPage';
import { SignIn } from './pages/Public/Authentication/SignInPage';
import { SignUp } from './pages/Public/Authentication/SignUpPage';
import { ProtectedRoutes } from './components/Common/ProtectedRoutes';
import { SubjectAndClassOverview } from './pages/My/Personal/SubjectAndClassOverviewPage';
import { routes } from './routes';
import { PersonalLayout } from './components/Common/Layouts/PersonalLayout';
import { CourseLayout } from './components/Common/Layouts/CourseLayout';
import { StudentOverview } from './pages/My/Personal/StudentOverviewPage';
import { GradeOverview } from './pages/My/CourseContext/GradeOverviewPage';
import { CourseBook } from './pages/My/CourseContext/CourseBookPage';
import { ScheduleConfiguration } from './pages/My/CourseContext/ScheduleConfigurationPage';
import { StudentDetail } from './pages/My/CourseContext/StudentDetailPage';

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
      <Box sx={{ display: '-webkit-box', flexGrow: 1, width: '100%' }}>
        <Routes>
          <Route
            element={
              <Navigate
                to={`${routes.my.root}/${routes.my.personal.root}/${routes.my.personal.subjects}`}
              />
            }
            path={routes.public.root}
          />
          <Route element={<SignIn />} path={routes.public.signIn} />
          <Route element={<SignUp />} path={routes.public.signUp} />
          {/* ---------------------------- My Section ------------------------------ */}
          <Route element={<ProtectedRoutes />} path={routes.my.root}>
            <Route
              element={
                <Navigate
                  to={`${routes.my.personal.root}/${routes.my.personal.subjects}`}
                />
              }
              index
            />
            <Route element={<PersonalLayout />} path={routes.my.personal.root}>
              <Route
                element={<Navigate to={routes.my.personal.subjects} />}
                index
              />
              <Route
                element={<SubjectAndClassOverview />}
                path={routes.my.personal.subjects}
              />
              <Route
                element={<StudentOverview />}
                path={routes.my.personal.students}
              />
            </Route>
            <Route element={<CourseLayout />} path={`${routes.my.course.root}`}>
              {/* --------------------- Course Section ----------------------------- */}
              <Route
                element={<Navigate to={routes.my.course.grades} />}
                index
              />
              <Route element={<Navigate to={routes.my.course.grades} />} />
              <Route
                element={<GradeOverview />}
                path={routes.my.course.grades}
              />
              <Route
                element={<CourseBook />}
                path={routes.my.course.courseBook}
              />
              <Route
                element={<StudentDetail />}
                path={routes.my.course.studentDetail}
              />
              <Route
                element={<ScheduleConfiguration />}
                path={routes.my.course.scheduleConfiguration}
              />
            </Route>
          </Route>
        </Routes>
      </Box>
      <Footer />
    </Box>
  );
};
