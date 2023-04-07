import { Box, Button, Paper, Stack, Typography } from '@mui/material';
import { blue } from '@mui/material/colors';
import { useParams } from 'react-router-dom';

import { useStudentsByClass } from '../../../hooks/queries/useStudentsByClass';

const buttonStyles = {};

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
    <Box sx={{ height: '100%' }}>
      <Stack direction="row" spacing={1}>
        <Button variant="contained">Oral</Button>
        <Button variant="contained">Written</Button>
        <Button variant="contained">Delivery</Button>
      </Stack>
      <Paper sx={{ height: '100%' }} />
    </Box>
  );
};
