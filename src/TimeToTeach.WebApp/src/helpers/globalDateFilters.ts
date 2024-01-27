import dayjs, { Dayjs } from 'dayjs';

import { LocalStorageKeys } from '../localStorage';
import { DateRange } from '../components/Common/Date/DateRangePicker';

export const maxEndDate: Dayjs = dayjs().add(6, 'month');
export const minStartDate: Dayjs = dayjs().subtract(6, 'month');

export function getDateRangeFilter(): DateRange {
  const startDateFilter = getStartDateFilter();

  return {
    from: startDateFilter,
    to: getEndDateFilter(startDateFilter),
  };
}

function getStartDateFilter() {
  const startDateStringFilter = window.localStorage.getItem(
    LocalStorageKeys.StartDateFilter,
  );

  let startDateFilter: Dayjs;

  if (startDateStringFilter) {
    startDateFilter = dayjs(startDateStringFilter);

    if (startDateFilter.isBefore(minStartDate)) {
      startDateFilter = minStartDate;

      window.localStorage.setItem(
        LocalStorageKeys.StartDateFilter,
        startDateFilter.formatDateOnly(),
      );
    }
  } else {
    startDateFilter = minStartDate;

    window.localStorage.setItem(
      LocalStorageKeys.StartDateFilter,
      startDateFilter.formatDateOnly(),
    );
  }

  return startDateFilter;
}

function getEndDateFilter(startDateFilter: Dayjs) {
  const endDateStringFilter = window.localStorage.getItem(
    LocalStorageKeys.EndDateFilter,
  );

  let endDateFilter: Dayjs;

  if (endDateStringFilter) {
    endDateFilter = dayjs(endDateStringFilter);

    if (endDateFilter.isBefore(startDateFilter)) {
      endDateFilter = maxEndDate;

      window.localStorage.setItem(
        LocalStorageKeys.EndDateFilter,
        endDateFilter.formatDateOnly(),
      );
    }
  } else {
    endDateFilter = maxEndDate;

    window.localStorage.setItem(
      LocalStorageKeys.EndDateFilter,
      endDateFilter.formatDateOnly(),
    );
  }

  return endDateFilter;
}

export function setDateRangeFilter(newDateRangeFilters: DateRange) {
  window.localStorage.setItem(
    LocalStorageKeys.StartDateFilter,
    newDateRangeFilters.from.formatDateOnly(),
  );

  window.localStorage.setItem(
    LocalStorageKeys.EndDateFilter,
    newDateRangeFilters.to.formatDateOnly(),
  );
}
