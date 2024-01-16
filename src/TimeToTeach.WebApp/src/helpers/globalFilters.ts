import dayjs, { Dayjs } from 'dayjs';

export const maxEndDate: Dayjs = dayjs().startOf('day').subtract(6, 'month');
export const minStartDate: Dayjs = dayjs().startOf('day').subtract(6, 'month');
