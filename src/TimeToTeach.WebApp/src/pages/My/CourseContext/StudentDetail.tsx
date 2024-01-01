import { useParams } from 'react-router-dom';
import {
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  SelectChangeEvent,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { useState } from 'react';

import { useCourse } from '../../../providers/CourseContext';
import { PersonalContainer } from '../../../components/Common/Container/PersonalContainer';
import { GradeGraph } from '../../../components/My/StudentDetail/GradeGraph';
import { GradeType } from '../../../types/my/grade/gradeType';

export const StudentDetail = () => {
  const { currentCourse } = useCourse();
  const { studentId } = useParams();

  const [gradeGraphType, setGradeGraphType] = useState<GradeType>(
    GradeType.Written,
  );

  const handleGradeGraphTypeChanged = (newGradeGraphType: any) => {
    setGradeGraphType(newGradeGraphType as GradeType);
  };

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
        <Box>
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
          <GradeGraph
            courseId={currentCourse.id}
            gradeType={gradeGraphType}
            studentId={studentId}
          />
        </Box>
      </Stack>
    </PersonalContainer>
  );
};
