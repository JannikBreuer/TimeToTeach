import { Dayjs } from 'dayjs';
import { FunctionComponent } from 'react';
import {
  Paper,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableBody,
  Skeleton,
} from '@mui/material';

import { useStudentAttendanceStatistic } from '../../../hooks/queries/Student/useStudentAttendanceStatistic';
import { ContentLoadingError } from '../../Common/Error/ContentLoadingError';
import { StudentAttendanceStatus } from '../../../types/my/student/studentAttendanceStatus';
import { getEnumKeys } from '../../../helpers/enumHelper';
import { CenteredTextTableCell } from '../../Common/Table/CenteredTextTableCell';

type StudentAttendanceStatisticProps = {
  from: Dayjs;
  to: Dayjs;
  studentId: string;
  courseId: string;
};

export const StudentAttendanceStatistic: FunctionComponent<
  StudentAttendanceStatisticProps
> = ({ from, to, studentId, courseId }) => {
  const {
    isError: isErrorLoadingStudentAttendanceStatistic,
    isLoading: isLoadingStudentAttendanceStatistic,
    data: studentAttendanceStatistic,
  } = useStudentAttendanceStatistic(courseId, studentId, from, to);

  if (isErrorLoadingStudentAttendanceStatistic) {
    return (
      <ContentLoadingError errorMessage="Error loading homework statistic" />
    );
  }

  if (isLoadingStudentAttendanceStatistic) {
    return <Skeleton />;
  }

  const studentAttendanceStatusKeys = getEnumKeys(StudentAttendanceStatus);

  return (
    <Paper elevation={3} sx={{ width: '100%' }}>
      <Typography align="center" color="primary.dark" variant="h5">
        Attendance Detail
      </Typography>
      <Table>
        <TableHead>
          <TableRow>
            {studentAttendanceStatusKeys.map((x) => (
              <CenteredTextTableCell key={x} textContent={x} />
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            {studentAttendanceStatusKeys.map((x) => {
              if (x in studentAttendanceStatistic) {
                return (
                  <CenteredTextTableCell
                    key={x}
                    textContent={studentAttendanceStatistic[x]}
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
