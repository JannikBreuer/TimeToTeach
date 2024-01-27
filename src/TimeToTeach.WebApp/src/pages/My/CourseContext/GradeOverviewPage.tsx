import { Box, Skeleton, Tab, Tabs } from '@mui/material';
import { useState } from 'react';

import { useStudentsByClass } from '../../../hooks/queries/Student/useStudentsByClass';
import { PersonalContainer } from '../../../components/Common/Container/PersonalContainer';
import { GradeType } from '../../../types/my/grade/gradeType';
import { useCourse } from '../../../providers/CourseContext';
import { GradeGrid } from '../../../components/My/GradeOverview/Grid/GradeGrid';
import {
  DateRange,
  DateRangePicker,
} from '../../../components/Common/Date/DateRangePicker';
import { ContentLoadingError } from '../../../components/Common/Error/ContentLoadingError';
import { EndGradeGrid } from '../../../components/My/GradeOverview/Grid/EndGradeGrid';
import {
  getDateRangeFilter,
  maxEndDate,
  minStartDate,
  setDateRangeFilter,
} from '../../../helpers/globalDateFilters';

enum GradeSummaryType {
  GradeSummary = 'GradeSummary',
}

export const GradeOverview = () => {
  const { currentCourse } = useCourse();

  const [selectedGradeType, setSelectedGradeType] = useState<
    GradeType | GradeSummaryType
  >(GradeType.Oral);

  const defaultFilterDateRangeValue: DateRange = getDateRangeFilter();

  const [filterDateRange, setFilterDateRange] = useState<DateRange>(
    defaultFilterDateRangeValue,
  );

  // Maybe create a seperate DateRangeFilter COmponent who handles this shit
  const handleDateRangeChange = (newDateRange: DateRange) => {
    setDateRangeFilter(newDateRange);

    setFilterDateRange(newDateRange);
  };

  const {
    isLoading: isLoadingStudents,
    data: retrievedStudents,
    isError: isErrorLoadingStudents,
  } = useStudentsByClass(currentCourse.class.name);

  if (isErrorLoadingStudents) {
    return <ContentLoadingError errorMessage="Failed loading students." />;
  }

  const handleTabChange = (_: React.SyntheticEvent, newValue: GradeType) => {
    setSelectedGradeType(newValue);
  };

  return (
    <PersonalContainer title="Grades">
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Tabs value={selectedGradeType} onChange={handleTabChange}>
          <Tab label="Oral" value={GradeType.Oral} />
          <Tab label="Written" value={GradeType.Written} />
          <Tab label="Delivery" value={GradeType.Delivery} />
          <Tab label="Summary" value={GradeSummaryType.GradeSummary} />
        </Tabs>
        <DateRangePicker
          defaultValue={defaultFilterDateRangeValue}
          maxEndDate={maxEndDate}
          minStartDate={minStartDate}
          onDateRangeChange={handleDateRangeChange}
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
