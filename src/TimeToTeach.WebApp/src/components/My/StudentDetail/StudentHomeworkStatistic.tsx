import {
  Paper,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableBody,
  Skeleton,
} from '@mui/material';
import { FunctionComponent } from 'react';

import { useStudentHomeworkStatistic } from '../../../hooks/queries/Homework/useStudentHomeworkStatistic';
import { ContentLoadingError } from '../../Common/Error/ContentLoadingError';
import { getEnumKeys, getValueByKey } from '../../../helpers/enumHelper';
import { HomeWorkStatus } from '../../../types/my/homework/homeWorkStatus';
import { CenteredTextTableCell } from '../../Common/Table/CenteredTextTableCell';
import { DateRange } from '../../Common/Date/DateRangePicker';
import { getHomeworkStatusDisplayText } from '../../../enum/enumDisplayText';

type HomeworkStatisticProps = {
  filterDateRange: DateRange;
  courseId: string;
  studentId: string;
};

export const StudentHomeworkStatistic: FunctionComponent<
  HomeworkStatisticProps
> = ({ filterDateRange, courseId, studentId }) => {
  const {
    isError: isErrorLoadingStudentHomeworkStatistic,
    isPending: isLoadingStudentHomeworkStatistic,
    data: studentHomeworkStatistic,
  } = useStudentHomeworkStatistic(
    courseId,
    studentId,
    filterDateRange.from,
    filterDateRange.to,
  );

  if (isErrorLoadingStudentHomeworkStatistic) {
    return (
      <ContentLoadingError errorMessage="Error loading homework statistic" />
    );
  }

  if (isLoadingStudentHomeworkStatistic) {
    return <Skeleton />;
  }

  const homeworkStatusKeys = getEnumKeys(HomeWorkStatus);

  return (
    <Paper elevation={3} sx={{ width: '100%' }}>
      <Typography align="center" color="primary.dark" variant="h5">
        Homework Detail
      </Typography>
      <Table>
        <TableHead>
          <TableRow>
            {homeworkStatusKeys.map((x) => (
              <CenteredTextTableCell
                key={x}
                textContent={getHomeworkStatusDisplayText(
                  HomeWorkStatus[x as keyof typeof HomeWorkStatus],
                )}
              />
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            {homeworkStatusKeys.map((x) => {
              if (x in studentHomeworkStatistic) {
                return (
                  <CenteredTextTableCell
                    key={x}
                    textContent={studentHomeworkStatistic[x]}
                  />
                );
              }

              return <CenteredTextTableCell key={x} textContent="0" />;
            })}
          </TableRow>
        </TableBody>
      </Table>
    </Paper>
  );
};
