import { Box, Typography } from '@mui/material';
import { blue } from '@mui/material/colors';
import { useParams } from 'react-router-dom';

import { useStudentsByClass } from '../../../hooks/queries/useStudentsByClass';

export const GradesOverview = () => {
  // Todo: We should create a context/provider for that or?
  const { className, subjectName } = useParams();

  if (!className) {
    throw new Error('Class name can not be empty on this page');
  }

  const {
    isLoading: loadingStudents,
    data: students,
    isError: isErrorLoadingStudents,
  } = useStudentsByClass(className);

  // Todo: Get grades

  return (
    <Box sx={{ backgroundColor: blue[500], height: '100%' }}>
      <Typography>Class: Todo</Typography>
    </Box>
  );
};
