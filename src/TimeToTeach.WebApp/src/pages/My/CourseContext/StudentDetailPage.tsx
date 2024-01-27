import { useParams } from 'react-router-dom';
import { Box, Stack } from '@mui/material';
import { useState } from 'react';

import { useCourse } from '../../../providers/CourseContext';
import { PersonalContainer } from '../../../components/Common/Container/PersonalContainer';
import { GradeGraph } from '../../../components/My/StudentDetail/GradeGraph';
import { StudentHomeworkStatistic } from '../../../components/My/StudentDetail/StudentHomeworkStatistic';
import { StudentAttendanceStatistic } from '../../../components/My/StudentDetail/StudentAttendanceStatistic';
import { GradeStatistic } from '../../../components/My/StudentDetail/GradeStatistic';
import {
  DateRange,
  DateRangePicker,
} from '../../../components/Common/Date/DateRangePicker';
import {
  getDateRangeFilter,
  maxEndDate,
  minStartDate,
  setDateRangeFilter,
} from '../../../helpers/globalDateFilters';

export const StudentDetail = () => {
  const { currentCourse } = useCourse();
  const { studentId } = useParams();

  const defaultFilterDateRangeValue: DateRange = getDateRangeFilter();

  const [filterDateRange, setFilterDateRange] = useState<DateRange>(
    defaultFilterDateRangeValue,
  );

  // Maybe create a seperate DateRangeFilter COmponent who handles this shit
  const handleDateRangeChange = (newDateRange: DateRange) => {
    setDateRangeFilter(newDateRange);

    setFilterDateRange(newDateRange);
  };

  if (!studentId) {
    throw new Error('Not possible');
  }

  return (
    <PersonalContainer title="Jannik Breuer">
      <Stack spacing={2}>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
          <DateRangePicker
            defaultValue={defaultFilterDateRangeValue}
            maxEndDate={maxEndDate}
            minStartDate={minStartDate}
            onDateRangeChange={handleDateRangeChange}
          />
        </Box>
        <GradeStatistic
          courseId={currentCourse.id}
          filterDateRange={filterDateRange}
          studentId={studentId}
        />
        <Stack direction="row" spacing={2}>
          <StudentHomeworkStatistic
            courseId={currentCourse.id}
            filterDateRange={filterDateRange}
            studentId={studentId}
          />
          <StudentAttendanceStatistic
            courseId={currentCourse.id}
            filterDateRange={filterDateRange}
            studentId={studentId}
          />
        </Stack>
        <GradeGraph
          courseId={currentCourse.id}
          filterDateRange={filterDateRange}
          studentId={studentId}
        />
      </Stack>
    </PersonalContainer>
  );
};
