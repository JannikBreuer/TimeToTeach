import {
  Button,
  Skeleton,
  Tab,
  Tabs,
  Tooltip,
  Typography,
} from '@mui/material';
import {
  DataGrid,
  GridCellParams,
  GridColDef,
  GridRenderCellParams,
  MuiEvent,
} from '@mui/x-data-grid';
import { useEffect, useState } from 'react';

import { useStudentsByClass } from '../../../hooks/queries/useStudentsByClass';
import { PersonalContainer } from '../../../components/Common/Container/PersonalContainer';
import { Grade } from '../../../types/my/grade';
import { GradeType } from '../../../types/my/gradeType';
import { useCourse } from '../../../providers/CourseContext';
import { useDeleteGrade } from '../../../hooks/mutation/Grade/useDeleteGrade';
import { useDialog } from '../../../providers/DialogContext';
import { getGradeWithSignByGradePoints } from '../../../helpers/gradeFormatter';
import { useCourseGradeEntries } from '../../../hooks/queries/useCourseGradeEntries';

import { GradePicker } from './GradePicker';
import { GridBoxWithCenteredContent } from './GridBoxWithCenteredContent';
import { GradeGrid } from './GradeGrid';

export const GradeOverview = () => {
  const { currentClass, currentSubject } = useCourse();

  const [selectedGradeType, setSelectedGradeType] = useState<GradeType>(
    GradeType.Oral,
  );

  const {
    isLoading: isLoadingCourseGradeEntries,
    data: courseGradeEntries,
    isError: isErrorLoadingCourseGradeEntries,
  } = useCourseGradeEntries({
    subjectId: currentSubject.id,
    classId: currentClass.id,
    type: selectedGradeType,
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
      <Tabs value={selectedGradeType} onChange={handleTabChange}>
        <Tab label="Oral" value={GradeType.Oral} />
        <Tab label="Written" value={GradeType.Written} />
        <Tab label="Delivery" value={GradeType.Delivery} />
      </Tabs>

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
