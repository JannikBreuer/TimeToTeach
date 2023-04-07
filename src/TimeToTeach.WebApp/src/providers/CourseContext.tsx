import {
  FunctionComponent,
  PropsWithChildren,
  createContext,
  useContext,
} from 'react';

import { ClassDetail } from '../types/my/class';
import { Subject } from '../types/my/subject';

type CourseProviderProps = {
  className: string;
  subjectName: string;
};

type CourseContextProps = {
  currentClass: ClassDetail | null;
  currentSubject: Subject | null;
};

export const CourseContext = createContext<CourseContextProps>({
  currentClass: null,
  currentSubject: null,
});

export function useCourse(): CourseContextProps {
  const ctx = useContext(CourseContext);

  if (ctx == null) {
    throw new Error('Cannot use a course context outside of ContextProvider');
  }

  return ctx;
}

// export const CourseProvider: FunctionComponent<
//   PropsWithChildren<CourseProviderProps>
// > = ({ children, className, subjectName }) => {

//     const currentClass = getClass

//   <CourseContext.Provider value={}>{children}</CourseContext.Provider>;
// };
