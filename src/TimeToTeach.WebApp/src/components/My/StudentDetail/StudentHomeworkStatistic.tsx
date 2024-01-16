import {
  Paper,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableBody,
  Skeleton,
} from '@mui/material';
import { Dayjs } from 'dayjs';
import { FunctionComponent } from 'react';

import { useStudentHomeworkStatistic } from '../../../hooks/queries/Homework/useStudentHomeworkStatistic';
import { ContentLoadingError } from '../../Common/Error/ContentLoadingError';
import { getEnumKeys } from '../../../helpers/enumHelper';
import { HomeWorkStatus } from '../../../types/my/homework/homeWorkStatus';
import { CenteredTextTableCell } from '../../Common/Table/CenteredTextTableCell';

type HomeworkStatisticProps = {
  from: Dayjs;
  to: Dayjs;
  courseId: string;
  studentId: string;
};

export const StudentHomeworkStatistic: FunctionComponent<
  HomeworkStatisticProps
> = ({ from, to, courseId, studentId }) => {
  const {
    isError: isErrorLoadingStudentHomeworkStatistic,
    isLoading: isLoadingStudentHomeworkStatistic,
    data: studentHomeworkStatistic,
  } = useStudentHomeworkStatistic(courseId, studentId, from, to);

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
              <CenteredTextTableCell key={x} textContent={x} />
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
