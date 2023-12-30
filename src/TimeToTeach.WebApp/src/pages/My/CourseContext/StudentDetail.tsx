import { useParams } from 'react-router-dom';
import {
  Box,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { LineChart } from '@mui/x-charts/LineChart';

import { useCourse } from '../../../providers/CourseContext';
import { PersonalContainer } from '../../../components/Common/Container/PersonalContainer';

export const StudentDetail = () => {
  const { currentCourse } = useCourse();
  const { studentId } = useParams();

  if (!studentId) {
    throw new Error('Not possible');
  }

  return (
    <PersonalContainer title="Jannik Breuer">
      <Stack spacing={3}>
        <Paper elevation={3}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Summary</TableCell>
                <TableCell>Oral End Grade</TableCell>
                <TableCell>Written End Grade</TableCell>
                <TableCell>Delivery End Grade</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                <TableCell>1</TableCell>
                <TableCell>2</TableCell>
                <TableCell>3</TableCell>
                <TableCell>4</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </Paper>
        <Stack direction="row" spacing={2}>
          <Paper elevation={3} sx={{ width: '100%' }}>
            <Typography align="center" color="primary.dark" variant="h5">
              Homework Detail
            </Typography>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Done</TableCell>
                  <TableCell>Not Done</TableCell>
                  <TableCell>Later Done</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>1</TableCell>
                  <TableCell>2</TableCell>
                  <TableCell>3</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Paper>
          <Paper elevation={3} sx={{ width: '100%' }}>
            <Typography align="center" color="primary.dark" variant="h5">
              Attendance Detail
            </Typography>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Present</TableCell>
                  <TableCell>Excused</TableCell>
                  <TableCell>Unexcused</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>3</TableCell>
                  <TableCell>5</TableCell>
                  <TableCell>8</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Paper>
        </Stack>
        <Stack direction="row" spacing={2}>
          <Paper elevation={3} sx={{ width: '100%' }}>
            <Typography align="center" color="primary.dark" variant="h5">
              Oral Grades
            </Typography>
            <Box height="300px">
              <LineChart
                series={[{ data: [1, 2, 3, 5] }]}
                xAxis={[{ data: [1993, 1994, 1995, 1996] }]}
              />
            </Box>
          </Paper>
          <Paper elevation={3} sx={{ width: '100%' }}>
            <Typography align="center" color="primary.dark" variant="h5">
              Written Grades
            </Typography>
            <Box height="300px">
              <LineChart
                series={[{ data: [1, 2, 3, 5] }]}
                xAxis={[{ data: [1993, 1994, 1995, 1996] }]}
              />
            </Box>
          </Paper>
        </Stack>
        <Paper elevation={3} sx={{ width: '100%' }}>
          <Typography align="center" color="primary.dark" variant="h5">
            Delivery Grades Grades
          </Typography>
          <Box height="300px">
            <LineChart
              series={[{ data: [1, 2, 3, 5] }]}
              xAxis={[{ data: [1993, 1994, 1995, 1996] }]}
            />
          </Box>
        </Paper>
      </Stack>
    </PersonalContainer>
  );
};
