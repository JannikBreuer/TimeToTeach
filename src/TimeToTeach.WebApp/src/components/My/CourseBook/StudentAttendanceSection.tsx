import { FunctionComponent, useCallback } from 'react';
import {
  Accordion,
  AccordionSummary,
  Typography,
  AccordionDetails,
  Box,
  List,
  ListItem,
  ListItemText,
  Checkbox,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

import { StudentAttendance } from '../../../types/my/student/studentAttendance';
import { Student } from '../../../types/my/student/student';
import { getStudentNameLabel } from '../../../helpers/studentHelper';
import { CourseBookEntry } from '../../../types/my/courseBook/courseBookEntry';

type StudentAttendancesSectionProps = {
  studentAttendances: StudentAttendance[];
  students: Student[];
  handleUpdateCourseBookEntry: (
    updatedEntry: Partial<CourseBookEntry>,
    prevEntry?: CourseBookEntry,
  ) => void;
};

export const StudentAttendancesSection: FunctionComponent<
  StudentAttendancesSectionProps
> = ({ studentAttendances, students, handleUpdateCourseBookEntry }) => {
  const handleStudentAttendanceChanged = useCallback(
    (updatedStudentAttendance: StudentAttendance) => {
      const index = studentAttendances.findIndex(
        (studentAttendance) =>
          studentAttendance.studentId === updatedStudentAttendance.studentId,
      );

      const newArray = [...studentAttendances];

      if (index !== -1) {
        newArray[index] = {
          studentId: updatedStudentAttendance.studentId,
          isPresent: updatedStudentAttendance.isPresent,
        };

        handleUpdateCourseBookEntry({ studentAttendances: newArray });
      }
    },
    [handleUpdateCourseBookEntry, studentAttendances],
  );

  const onStudentAttendanceListChanged = (isPresent: boolean, id: string) => {
    handleStudentAttendanceChanged({ isPresent, studentId: id });
  };

  return (
    <Accordion elevation={0}>
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Typography variant="h6">Student Attendances</Typography>
      </AccordionSummary>
      <AccordionDetails>
        <List
          sx={{
            position: 'relative',
            overflow: 'auto',
          }}
        >
          <Box>
            <Box
              sx={{
                width: '100%',
                display: 'flex',
                justifyContent: 'space-between',
              }}
            >
              <Typography variant="subtitle2">Students</Typography>
              <Typography variant="subtitle2">Is present</Typography>
            </Box>
            {studentAttendances.map((x) => (
              <ListItem key={x.studentId}>
                <Box
                  sx={{
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'space-between',
                  }}
                >
                  <ListItemText
                    primary={getStudentNameLabel(
                      students.find((s) => s.id == x.studentId)!,
                    )}
                  />
                  <Checkbox
                    checked={x.isPresent}
                    onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                      onStudentAttendanceListChanged(
                        event.target.checked,
                        x.studentId,
                      )
                    }
                  />
                </Box>
              </ListItem>
            ))}
          </Box>
        </List>
      </AccordionDetails>
    </Accordion>
  );
};
