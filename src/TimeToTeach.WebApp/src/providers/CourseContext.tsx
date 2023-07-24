import {
  FunctionComponent,
  PropsWithChildren,
  createContext,
  useContext,
} from 'react';
import { Backdrop, CircularProgress } from '@mui/material';
import { useParams } from 'react-router-dom';

import { ClassDetail } from '../types/my/class';
import { Subject } from '../types/my/subject';
import { Course } from '../types/my/course';
import { UseCourseById } from '../hooks/queries/useCourseById';

type CourseContextProps = {
  currentCourse: Course;
};

export const CourseContext = createContext<CourseContextProps>({
  currentCourse: {
    id: '',
    class: { name: '', id: '' },
    subject: { name: '', id: '', createdAt: '' },
    createdAt: '',
  },
});

export function useCourse(): CourseContextProps {
  const ctx = useContext(CourseContext);

  if (ctx == null) {
    throw new Error('Cannot use a course context outside of ContextProvider');
  }

  return ctx;
}

export const CourseProvider: FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const { courseId } = useParams();

  if (!courseId) {
    throw new Error(
      'The course provider can not be used outside of the subject/class route!',
    );
  }

  const {
    data: receivedCourse,
    isLoading: isLoadingCourse,
    isError: isErrorLoadingCourse,
  } = UseCourseById({ courseId });

  return (
    <CourseContext.Provider
      value={{
        currentCourse: receivedCourse as Course,
      }}
    >
      {!isLoadingCourse ? (
        children
      ) : (
        // Todo: Redirect to error page if isError is true.
        <Backdrop open>
          <CircularProgress />
        </Backdrop>
      )}
    </CourseContext.Provider>
  );
};
