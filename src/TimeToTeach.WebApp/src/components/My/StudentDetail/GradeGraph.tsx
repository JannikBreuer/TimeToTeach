import { Paper, Typography, Skeleton, Box } from '@mui/material';
import { FunctionComponent } from 'react';
import {
  LineChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Line,
  ResponsiveContainer,
  Tooltip,
  TooltipProps,
} from 'recharts';
import dayjs from 'dayjs';

import { GradeType } from '../../../types/my/grade/gradeType';
import { Performance } from '../../../types/my/grade/performance';
import { ContentLoadingError } from '../../Common/Error/ContentLoadingError';
import { UsePerformancesByGradeTypeAndStudent } from '../../../hooks/queries/Performance/usePerformancesByGradeTypeAndStudent';
import {
  getGradeWithSignByGradePoints,
  gradeMapping,
} from '../../../helpers/gradeFormatter';
import { getEnumKeyByValue } from '../../../helpers/enumHelper';

// Not sure if this should be part of the backend
function calculateAverageGrades(
  performances: Performance[],
): { month: string; averageGrade: string; averagePoints: number }[] {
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
    const averagePoints =
      monthlyAverages[month].sum / monthlyAverages[month].count;

    const averageGrade = getGradeWithSignByGradePoints(averagePoints);

    const monthName = dayjs().month(Number(month)).format('MMMM');

    return { month: monthName, averagePoints, averageGrade };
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

  const CustomToolTip: FunctionComponent<TooltipProps<number, string>> = ({
    active,
    payload,
    label,
  }) => {
    if (active && payload) {
      // payload[0] contains data for the current point
      const gradePoints = payload[0].value;
      const grade = getGradeWithSignByGradePoints(gradePoints!);

      return (
        <Box
          sx={{ background: '#fff', border: '1px solid #ccc', padding: '10px' }}
        >
          <Typography>{`Month: ${label}`}</Typography>
          <Typography>{`Grade: ${grade}`}</Typography>
        </Box>
      );
    }

    return null;
  };

  return (
    <Paper elevation={3} sx={{ width: '100%' }}>
      <Typography align="center" color="primary.dark" variant="h5">
        {getEnumKeyByValue(GradeType, gradeType)}
      </Typography>
      <ResponsiveContainer height={300} width="100%">
        <LineChart data={averageGrades}>
          <CartesianGrid strokeDasharray="3 3" />
          <YAxis
            dataKey="averagePoints"
            tickFormatter={(value) => {
              return getGradeWithSignByGradePoints(value);
            }}
            ticks={gradeMapping
              .map((x) => x.gradePoints)
              .sort((a, b) => (a > b ? 1 : -1))}
            allowDataOverflow
          />
          <XAxis dataKey="month" />
          <Tooltip content={<CustomToolTip />} />
          <Line dataKey="averagePoints" stroke="#8884d8" type="monotone" />
        </LineChart>
      </ResponsiveContainer>
    </Paper>
  );
};
