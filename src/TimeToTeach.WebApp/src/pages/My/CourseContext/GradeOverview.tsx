import { Box, Skeleton, Tab, Tabs, Typography } from '@mui/material';
import { useState } from 'react';
import dayjs, { Dayjs } from 'dayjs';

import { useStudentsByClass } from '../../../hooks/queries/useStudentsByClass';
import { PersonalContainer } from '../../../components/Common/Container/PersonalContainer';
import { GradeType } from '../../../types/my/gradeType';
import { useCourse } from '../../../providers/CourseContext';
import { useCourseGradeEntries } from '../../../hooks/queries/useCourseGradeEntries';
import { GradeGrid } from '../../../components/My/GradeOverview/GradeGrid';
import {
  DateRange,
  DateRangePicker,
} from '../../../components/Common/Date/DateRangePicker';

export const GradeOverview = () => {
  const { currentClass, currentSubject } = useCourse();

  const [selectedGradeType, setSelectedGradeType] = useState<GradeType>(
    GradeType.Oral,
  );

  const minStartDate: Dayjs = dayjs().subtract(6, 'month');
  const maxEndDate: Dayjs = dayjs();

  const defaultValue: DateRange = {
    startDate: minStartDate,
    endDate: maxEndDate,
  };

  const [filterDateRange, setFilterDateRange] =
    useState<DateRange>(defaultValue);

  const {
    isLoading: isLoadingCourseGradeEntries,
    data: courseGradeEntries,
    isError: isErrorLoadingCourseGradeEntries,
  } = useCourseGradeEntries({
    subjectId: currentSubject.id,
    classId: currentClass.id,
    type: selectedGradeType,
    from: filterDateRange.startDate.utc(),
    to: filterDateRange.endDate.utc(),
  });

  const {
    isLoading: isLoadingStudents,
    data: retrievedStudents,
    isError: isErrorLoadingStudents,
  } = useStudentsByClass(currentClass.name);

  if (isErrorLoadingCourseGradeEntries || isErrorLoadingStudents) {
    return (
      <Typography>
        Something went wrong while loading the students and grades. Please
        reload the page.
      </Typography>
    );
  }

  const handleTabChange = (_: React.SyntheticEvent, newValue: GradeType) => {
    setSelectedGradeType(newValue);
  };

  return (
    <PersonalContainer title="Grades">
      <Box
        sx={{ display: 'flex', justifyContent: 'space-between', marginTop: 5 }}
      >
        <Tabs value={selectedGradeType} onChange={handleTabChange}>
          <Tab label="Oral" value={GradeType.Oral} />
          <Tab label="Written" value={GradeType.Written} />
          <Tab label="Delivery" value={GradeType.Delivery} />
        </Tabs>
        <DateRangePicker
          defaultValue={defaultValue}
          maxEndDate={maxEndDate}
          minStartDate={minStartDate}
          onDateRangeChange={setFilterDateRange}
        />
      </Box>

      {isLoadingCourseGradeEntries || isLoadingStudents ? (
        <Skeleton />
      ) : (
        <GradeGrid
          existingCourseGradeEntries={courseGradeEntries}
          existingStudents={retrievedStudents}
          selectedGradeType={selectedGradeType}
        />
      )}
    </PersonalContainer>
  );
};
