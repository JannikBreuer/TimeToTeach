// eslint-disable-next-line @typescript-eslint/no-unused-vars
import dayjs from 'dayjs';

import { DayOfWeek } from '../types/global/DayOfWeek';

declare module 'dayjs' {
  // eslint-disable-next-line @typescript-eslint/consistent-type-definitions
  interface Dayjs {
    formatDateOnly(): string;
    getDayOfWeek(): DayOfWeek;
  }
}
