import {
  Paper,
  Table,
  TableHead,
  TableRow,
  TableBody,
  Skeleton,
} from '@mui/material';
import { FunctionComponent } from 'react';

import { useGradeSummary } from '../../../hooks/queries/Performance/useGradeSummary';
import { getGradeWithSignByGradePoints } from '../../../helpers/gradeFormatter';
import { ContentLoadingError } from '../../Common/Error/ContentLoadingError';
import { CenteredTextTableCell } from '../../Common/Table/CenteredTextTableCell';
import { DateRange } from '../../Common/Date/DateRangePicker';

type GradeStatisticProps = {
  studentId: string;
  courseId: string;
  filterDateRange: DateRange;
};

function getGradeWithSignOrPlaceholder(gradePoints: number | undefined | null) {
  const gradePlaceholderChar = '-';

  return gradePoints
    ? getGradeWithSignByGradePoints(gradePoints)
    : gradePlaceholderChar;
}

export const GradeStatistic: FunctionComponent<GradeStatisticProps> = ({
  studentId,
  courseId,
  filterDateRange,
}) => {
  const {
    isError: isErrorLoadingGradeSummary,
    isLoading: isLoadingGradeSummary,
    data: gradeSummary,
  } = useGradeSummary({
    courseId,
    from: filterDateRange.from,
    to: filterDateRange.to,
    studentId,
  });

  if (isErrorLoadingGradeSummary) {
    return <ContentLoadingError errorMessage="Error loading grade summary" />;
  }

  if (isLoadingGradeSummary) {
    return <Skeleton />;
  }

  return (
    <Paper elevation={3}>
      <Table>
        <TableHead>
          <TableRow>
            <CenteredTextTableCell textContent="End Grade" />
            <CenteredTextTableCell textContent="Oral End Grade" />
            <CenteredTextTableCell textContent="Written End Grade" />
            <CenteredTextTableCell textContent="Delivery End Grade" />
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <CenteredTextTableCell
              textContent={getGradeWithSignOrPlaceholder(
                gradeSummary.endGradePoints,
              )}
            />
            <CenteredTextTableCell
              textContent={getGradeWithSignOrPlaceholder(
                gradeSummary.averageOralGradePoints,
              )}
            />
            <CenteredTextTableCell
              textContent={getGradeWithSignOrPlaceholder(
                gradeSummary.averageWrittenGradePoints,
              )}
            />
            <CenteredTextTableCell
              textContent={getGradeWithSignOrPlaceholder(
                gradeSummary.averageDeliveryGradePoints,
              )}
            />
          </TableRow>
        </TableBody>
      </Table>
    </Paper>
  );
};
