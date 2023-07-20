import { SchedulerComponent } from './SchedulerComponent';
import { SchedulerProvider } from './SchedulerContext';

export const Scheduler = () => {
  return (
    <SchedulerProvider>
      <SchedulerComponent />
    </SchedulerProvider>
  );
};
