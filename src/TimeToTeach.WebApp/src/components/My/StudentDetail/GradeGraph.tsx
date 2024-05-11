import {
  Paper,
  Typography,
  Skeleton,
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
} from '@mui/material';
import { FunctionComponent, useState } from 'react';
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
import { DateRange } from '../../Common/Date/DateRangePicker';

// Not sure if this should be part of the backend
function calculateAverageGrades(
  performances: Performance[],
): { month: string; averageGrade: string; averagePoints: number }[] {
  const monthlyAverages: Record<string, { sum: number; count: number }> = {};

  const orderedPerformances = performances.sort((a, b) =>
    a.createdAtFilterDate.isBefore(b.createdAtFilterDate) ? 1 : -1,
  );

  orderedPerformances.forEach((performance) => {
    const month = performance.createdAtFilterDate.month();

    if (!monthlyAverages[month]) {
      monthlyAverages[month] = { sum: 0, count: 0 };
    }

    const accumulatedMonth = Object.keys(monthlyAverages).filter(
      (m) => parseInt(m) >= month,
    );

    accumulatedMonth.forEach((accMonth) => {
      performance.grades.forEach((grade) => {
        monthlyAverages[accMonth].sum += grade.gradePoints;
        monthlyAverages[accMonth].count += 1;
      });
    });
  });

  const averages = Object.keys(monthlyAverages).map((month) => {
    const averagePoints = Math.round(
      monthlyAverages[month].sum / monthlyAverages[month].count,
    );

    const averageGrade = getGradeWithSignByGradePoints(averagePoints);

    const monthName = dayjs().month(Number(month)).format('MMMM');

    return { month: monthName, averagePoints, averageGrade };
  });

  return averages;
}

type GradeGraphProps = {
  courseId: string;
  studentId: string;
  filterDateRange: DateRange;
};

export const GradeGraph: FunctionComponent<GradeGraphProps> = ({
  courseId,
  studentId,
  filterDateRange,
}) => {
  const [gradeGraphType, setGradeGraphType] = useState<GradeType>(
    GradeType.Written,
  );

  const handleGradeGraphTypeChanged = (newGradeGraphType: unknown) => {
    setGradeGraphType(newGradeGraphType as GradeType);
  };

  const {
    isError: isErrorLoadingPerformances,
    isPending: isLoadingPerformances,
    data: performances,
  } = UsePerformancesByGradeTypeAndStudent({
    courseId,
    type: gradeGraphType,
    studentId,
    from: filterDateRange.from,
    to: filterDateRange.to,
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
    if (active && payload && payload.length > 0) {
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
    <Box>
      <Paper elevation={3} sx={{ p: 1 }}>
        <Box sx={{ mb: 1, display: 'flex', justifyContent: 'flex-end' }}>
          <FormControl>
            <InputLabel id="graph-grade-type-select-label">
              Grade type
            </InputLabel>
            <Select
              label="Grade type"
              labelId="graph-grade-type-select-label"
              value={gradeGraphType.toString()}
              onChange={(event: SelectChangeEvent) =>
                handleGradeGraphTypeChanged(event.target.value)
              }
            >
              <MenuItem value={GradeType.Written}>Written</MenuItem>
              <MenuItem value={GradeType.Oral}>Oral</MenuItem>
              <MenuItem value={GradeType.Delivery}>Delivery</MenuItem>
            </Select>
          </FormControl>
        </Box>
        <ResponsiveContainer height={300} width="98%">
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
    </Box>
  );
};
