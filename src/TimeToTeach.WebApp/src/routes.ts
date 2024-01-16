// Todo: Currently it sucks that we use relative pathes, because each component that uses links, has to know where he is
// to build the corresponding url. Find a better solution for that. Why shouldn't we use full routes? and just partiel routes
// for the router.
export const routes = {
  public: {
    signIn: 'sign-in',
    signUp: 'sign-up',
    root: '/',
    privacy: 'privacy',
    imprint: 'imprint',
  },
  my: {
    root: '/my',

    personal: {
      root: 'personal',
      subjects: 'subjects',
      students: 'students',
    },

    course: {
      root: 'course/:courseId',
      grades: 'grades',
      courseBook: 'coursebook',
      studentDetail: 'student/:studentId',
      scheduleConfiguration: 'scheduleconfiguration',
      getAbsoluteRootUrl: (courseId: string) =>
        `${routes.my.root}/course/${courseId}`,
      getAbsoluteStudentDetailUrl: (studentId: string, courseId: string) =>
        `${routes.my.course.getAbsoluteRootUrl(courseId)}/student/${studentId}`,
    },
  },
};
