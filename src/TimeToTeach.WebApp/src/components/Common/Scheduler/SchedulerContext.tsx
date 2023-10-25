import dayjs, { Dayjs } from 'dayjs';
import {
  FunctionComponent,
  PropsWithChildren,
  createContext,
  useContext,
  useState,
} from 'react';

import { getWeekDays } from '../Date/DateHelper';
import { MaxSchoolHours } from '../../../constants/SchoolHours';

type SchedulerContextContextProps = {
  schoolHourRowCount: number;
  weekDays: Dayjs[];
  onSelectNextWeek: VoidFunction;
  onSelectPreviousWeek: VoidFunction;
  onSelectDate: (date: Dayjs) => void;
};

const defaultValues: SchedulerContextContextProps = {
  schoolHourRowCount: 7,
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

export const SchedulerProvider: FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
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

  return (
    <SchedulerContext.Provider
      value={{
        schoolHourRowCount: MaxSchoolHours,
        weekDays,
        onSelectDate: handleSelectDate,
        onSelectNextWeek: handleSelectNextWeek,
        onSelectPreviousWeek: handleSelectPreviousWeek,
      }}
    >
      {children}
    </SchedulerContext.Provider>
  );
};
