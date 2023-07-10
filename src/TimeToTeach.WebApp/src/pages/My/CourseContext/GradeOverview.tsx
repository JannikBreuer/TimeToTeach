import { Box, Skeleton, Tab, Tabs } from '@mui/material';
import { useState } from 'react';
import dayjs, { Dayjs } from 'dayjs';

import { useStudentsByClass } from '../../../hooks/queries/useStudentsByClass';
import { PersonalContainer } from '../../../components/Common/Container/PersonalContainer';
import { GradeType } from '../../../types/my/gradeType';
import { useCourse } from '../../../providers/CourseContext';
import { GradeGrid } from '../../../components/My/GradeOverview/GradeGrid';
import {
  DateRange,
  DateRangePicker,
} from '../../../components/Common/Date/DateRangePicker';
import { ContentLoadingError } from '../../../components/Common/Error/ContentLoadingError';
import { EndGradeGrid } from '../../../components/My/GradeOverview/EndGradeGrid';

enum GradeSummaryType {
  GradeSummary = 'GradeSummary',
}

export const GradeOverview = () => {
  const { currentClass } = useCourse();

  const [selectedGradeType, setSelectedGradeType] = useState<
    GradeType | GradeSummaryType
  >(GradeType.Oral);

  const minStartDate: Dayjs = dayjs().startOf('day').subtract(6, 'month');
  const maxEndDate: Dayjs = dayjs().startOf('day');

  const defaultValue: DateRange = {
    startDate: minStartDate,
    endDate: maxEndDate,
  };

  const [filterDateRange, setFilterDateRange] =
    useState<DateRange>(defaultValue);

  const {
    isLoading: isLoadingStudents,
    data: retrievedStudents,
    isError: isErrorLoadingStudents,
  } = useStudentsByClass(currentClass.name);

  if (isErrorLoadingStudents) {
    return <ContentLoadingError errorMessage="Failed loading students." />;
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
          <Tab label="Summary" value={GradeSummaryType.GradeSummary} />
        </Tabs>
        <DateRangePicker
          defaultValue={defaultValue}
          maxEndDate={maxEndDate}
          minStartDate={minStartDate}
          onDateRangeChange={setFilterDateRange}
        />
      </Box>

      {isLoadingStudents ? (
        <Skeleton />
      ) : (
        <Box sx={{ my: 2 }}>
          {selectedGradeType === GradeSummaryType.GradeSummary ? (
            <EndGradeGrid
              existingStudents={retrievedStudents}
              filterDateRange={filterDateRange}
            />
          ) : (
            <GradeGrid
              existingStudents={retrievedStudents}
              filterDateRange={filterDateRange}
              selectedGradeType={selectedGradeType}
            />
          )}
        </Box>
      )}
    </PersonalContainer>
  );
};
