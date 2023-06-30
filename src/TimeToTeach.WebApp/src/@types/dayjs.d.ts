import dayjs from 'dayjs';

declare module 'dayjs' {
  // eslint-disable-next-line @typescript-eslint/consistent-type-definitions
  interface Dayjs {
    formatDateOnly(): string;
  }
}
