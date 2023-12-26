import { FunctionComponent } from 'react';

import { ScheduleEvent } from './ScheduleEvent';
import { SchedulerComponent } from './SchedulerComponent';
import { SchedulerProvider } from './SchedulerContext';

type SchedulerProps = {
  scheduleEvents: ScheduleEvent[];
};

export const Scheduler: FunctionComponent<SchedulerProps> = ({
  scheduleEvents,
}) => {
  return (
    <SchedulerProvider scheduleEvents={scheduleEvents}>
      <SchedulerComponent />
    </SchedulerProvider>
  );
};
