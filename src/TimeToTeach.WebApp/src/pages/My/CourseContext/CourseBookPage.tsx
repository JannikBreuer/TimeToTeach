import { Skeleton } from '@mui/material';
import { useMemo } from 'react';

import { PersonalContainer } from '../../../components/Common/Container/PersonalContainer';
import { Scheduler } from '../../../components/Common/Scheduler';
import { useCourseBookEntries } from '../../../hooks/queries/CourseBookEntry/useCourseBookEntries';
import { useCourse } from '../../../providers/CourseContext';
import { ContentLoadingError } from '../../../components/Common/Error/ContentLoadingError';
import { ScheduleEvent } from '../../../components/Common/Scheduler/ScheduleEvent';

export const CourseBook = () => {
  const { currentCourse } = useCourse();

  // Todo: Not sure if this is performant. Its better to load only a range of months around the current day
  const {
    isLoading: isLoadingCourseBookEntries,
    isError: isErrorLoadingCourseBookEntries,
    data: courseBookEntries,
  } = useCourseBookEntries(currentCourse.id);

  const schedulerEvents: ScheduleEvent[] = useMemo(() => {
    return (
      courseBookEntries?.map((x) => {
        return {
          hour: x.hour,
          day: x.date,
          id: x.id,
          title: x.title,
        };
      }) ?? []
    );
  }, [courseBookEntries]);

  if (isErrorLoadingCourseBookEntries) {
    return (
      <ContentLoadingError errorMessage="Error while loading course book entries" />
    );
  }

  return (
    <PersonalContainer title="Class book">
      {isLoadingCourseBookEntries ? (
        <Skeleton />
      ) : (
        <Scheduler scheduleEvents={schedulerEvents} />
      )}
    </PersonalContainer>
  );
};
