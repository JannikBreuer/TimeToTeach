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
import { useClassByName } from '../hooks/queries/useClassByName';
import { useSubjectByName } from '../hooks/queries/useSubjectByName';
import { ClassGeneralInfo } from '../types/my/classGeneralInfo';

type CourseContextProps = {
  currentClass: ClassGeneralInfo;
  currentSubject: Subject;
};

export const CourseContext = createContext<CourseContextProps>({
  currentClass: { id: '', name: '' },
  currentSubject: { createdAt: '', id: '', name: '' },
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
  const { className, subjectName } = useParams();

  if (!className || !subjectName) {
    throw new Error(
      'The course provider can not be used outside of the subject/class route!',
    );
  }

  const {
    data: receivedClass,
    isLoading: isLoadingClass,
    isError: isErrorClass,
  } = useClassByName(className);

  const {
    data: receivedSubject,
    isLoading: isLoadingSubject,
    isError: isErrorSubject,
  } = useSubjectByName(subjectName);

  const isLoading = isLoadingSubject || isLoadingClass;

  return (
    <CourseContext.Provider
      value={{
        currentClass: receivedClass as ClassDetail,
        currentSubject: receivedSubject as Subject,
      }}
    >
      {!isLoading ? (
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
