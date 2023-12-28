import { Dayjs } from 'dayjs';

import { Grade } from './grade';

export type Performance = {
  id: string;
  displayName: string;
  grades: Grade[];
  createdAtFilterDate: Dayjs;
  createdAt: Dayjs;
};
