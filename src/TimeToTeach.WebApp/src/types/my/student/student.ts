import { Dayjs } from 'dayjs';

export type Student = {
  firstName: string;
  lastName: string;
  createdAt: Dayjs;
  id: string;
};
