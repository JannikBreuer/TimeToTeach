import dayjs, { Dayjs } from 'dayjs';
import {
  FunctionComponent,
  PropsWithChildren,
  createContext,
  useContext,
  useState,
} from 'react';
import { Skeleton } from '@mui/material';

import { getWeekDays } from '../Date/DateHelper';
import { CourseSchedule } from '../../../types/my/schedule/schedule';
import { useActiveSchedule } from '../../../hooks/queries/Schedule/useActiveSchedule';
import { useCourse } from '../../../providers/CourseContext';

import { ScheduleEvent } from './ScheduleEvent';

type SchedulerProviderProps = {
  scheduleEvents: ScheduleEvent[];
};

type SchedulerContextContextProps = {
  scheduleEvents: ScheduleEvent[];
  activeSchedule: CourseSchedule;
  weekDays: Dayjs[];
  onSelectNextWeek: VoidFunction;
  onSelectPreviousWeek: VoidFunction;
  onSelectDate: (date: Dayjs) => void;
};

const defaultValues: SchedulerContextContextProps = {
  activeSchedule: {
    startDate: dayjs(),
    scheduleEntries: [],
    isActive: true,
    isMultiWeek: true,
    id: '',
  },
  scheduleEvents: [],
  weekDays: [],
  onSelectNextWeek: () => ({}),
  onSelectPreviousWeek: () => ({}),
  onSelectDate: (date: Dayjs) => ({}),
};

export const SchedulerContext =
  createContext<SchedulerContextContextProps>(defaultValues);

export function useScheduler(): SchedulerContextContextProps {
  const ctx = useContext(SchedulerContext);

  if (ctx == null) {
    throw new Error('Cannot use scheduler outside of SchedulerProvider');
  }

  return ctx;
}

export const SchedulerProvider: FunctionComponent<
  PropsWithChildren<SchedulerProviderProps>
> = ({ children, scheduleEvents }) => {
  const [weekDays, setWeekDays] = useState<Dayjs[]>(getWeekDays(dayjs()));

  const handleSelectNextWeek = () => {
    const newStartDate = weekDays[weekDays.length - 1].add(1, 'day');

    setWeekDays(getWeekDays(newStartDate));
  };

  const handleSelectPreviousWeek = () => {
    const newEndDate = weekDays[0].subtract(1, 'day');

    setWeekDays(getWeekDays(newEndDate));
  };

  const handleSelectDate = (date: Dayjs) => {
    setWeekDays(getWeekDays(date));
  };

  const { currentCourse } = useCourse();

  const {
    isLoading: isLoadingSchedule,
    isError: isErrorLoadingSchedule,
    data: activeSchedule,
  } = useActiveSchedule(currentCourse.id);

  return (
    <SchedulerContext.Provider
      value={{
        scheduleEvents,
        activeSchedule: activeSchedule as CourseSchedule,
        weekDays,
        onSelectDate: handleSelectDate,
        onSelectNextWeek: handleSelectNextWeek,
        onSelectPreviousWeek: handleSelectPreviousWeek,
      }}
    >
      {!isLoadingSchedule ? (
        children
      ) : (
        // Todo: Redirect to error page if isError is true.
        <Skeleton />
      )}
    </SchedulerContext.Provider>
  );
};
