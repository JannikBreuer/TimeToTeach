import { useParams } from 'react-router-dom';
import { Box, Stack } from '@mui/material';
import dayjs, { Dayjs } from 'dayjs';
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
import { maxEndDate, minStartDate } from '../../../helpers/globalFilters';

export const StudentDetail = () => {
  const { currentCourse } = useCourse();
  const { studentId } = useParams();

  const defaultFilterDateRangeValue: DateRange = {
    startDate: minStartDate,
    endDate: maxEndDate,
  };

  const [filterDateRange, setFilterDateRange] = useState<DateRange>(
    defaultFilterDateRangeValue,
  );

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
            onDateRangeChange={setFilterDateRange}
          />
        </Box>
        <GradeStatistic
          courseId={currentCourse.id}
          from={filterDateRange.startDate}
          studentId={studentId}
          to={filterDateRange.endDate}
        />
        <Stack direction="row" spacing={2}>
          <StudentHomeworkStatistic
            courseId={currentCourse.id}
            from={filterDateRange.startDate}
            studentId={studentId}
            to={filterDateRange.endDate}
          />
          <StudentAttendanceStatistic
            courseId={currentCourse.id}
            from={filterDateRange.startDate}
            studentId={studentId}
            to={filterDateRange.endDate}
          />
        </Stack>
        <GradeGraph courseId={currentCourse.id} studentId={studentId} />
      </Stack>
    </PersonalContainer>
  );
};
