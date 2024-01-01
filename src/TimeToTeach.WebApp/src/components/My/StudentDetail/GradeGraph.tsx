import { Paper, Typography, Skeleton, Tooltip } from '@mui/material';
import { FunctionComponent } from 'react';
import {
  LineChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Legend,
  Line,
  ResponsiveContainer,
  TooltipProps,
} from 'recharts';
import dayjs from 'dayjs';

import { GradeType } from '../../../types/my/grade/gradeType';
import { Performance } from '../../../types/my/grade/performance';
import { ContentLoadingError } from '../../Common/Error/ContentLoadingError';
import { UsePerformancesByGradeTypeAndStudent } from '../../../hooks/queries/Performance/usePerformancesByGradeTypeAndStudent';

// Not sure if this should be part of the backend
function calculateAverageGrades(
  performances: Performance[],
): { month: string; average: number }[] {
  const monthlyAverages: Record<string, { sum: number; count: number }> = {};

  const orderedPerformances = performances.sort((a, b) =>
    a.createdAtFilterDate.isAfter(b.createdAtFilterDate) ? 1 : -1,
  );

  orderedPerformances.forEach((performance) => {
    const month = performance.createdAtFilterDate.month();

    if (!monthlyAverages[month]) {
      monthlyAverages[month] = { sum: 0, count: 0 };
    }

    const accumulatedMonth = Object.keys(monthlyAverages).filter(
      (m) => parseInt(m) <= month,
    );

    accumulatedMonth.forEach((accMonth) => {
      performance.grades.forEach((grade) => {
        monthlyAverages[accMonth].sum += grade.gradePoints;
        monthlyAverages[accMonth].count += 1;
      });
    });
  });

  const averages = Object.keys(monthlyAverages).map((month) => {
    const average = monthlyAverages[month].sum / monthlyAverages[month].count;

    const monthName = dayjs().month(Number(month)).format('MMMM');

    return { month: monthName, average };
  });

  return averages;
}

type GradeGraphProps = {
  gradeType: GradeType;
  courseId: string;
  studentId: string;
};

export const GradeGraph: FunctionComponent<GradeGraphProps> = ({
  gradeType,
  courseId,
  studentId,
}) => {
  // get grades by gradetype and student
  const {
    isError: isErrorLoadingPerformances,
    isLoading: isLoadingPerformances,
    data: performances,
  } = UsePerformancesByGradeTypeAndStudent({
    courseId,
    type: gradeType,
    studentId,
  });

  if (isErrorLoadingPerformances) {
    return <ContentLoadingError errorMessage="Error loading performance" />;
  }

  if (isLoadingPerformances) {
    return <Skeleton />;
  }

  const averageGrades = calculateAverageGrades(performances);

  return (
    <Paper elevation={3} sx={{ width: '100%' }}>
      <Typography align="center" color="primary.dark" variant="h5">
        {gradeType}
      </Typography>
      <ResponsiveContainer height={300} width="100%">
        <LineChart data={averageGrades} id="test-graph">
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Legend />
          <Tooltip children={undefined} title="Test" />
          <Line dataKey="average" stroke="#8884d8" type="monotone" />
        </LineChart>
      </ResponsiveContainer>
    </Paper>
  );
};

const CustomTooltip: FunctionComponent<TooltipProps> = ({
  active,
  payload,
  label,
}) => {
  if (active) {
    return (
      <div className="custom-tooltip">
        <p>{`Month: ${label}`}</p>
        <p>{`Average Grade: ${payload[0].value}`}</p>
      </div>
    );
  }

  return null;
};
