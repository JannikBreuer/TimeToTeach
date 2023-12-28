import { FunctionComponent, useCallback, useMemo } from 'react';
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
import {
  RadioGroupList,
  ToggleListItem,
} from '../../Common/Lists/RadioGroupList';
import { StudentAttendanceStatus } from '../../../types/my/student/studentAttendanceStatus';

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
          status: updatedStudentAttendance.status,
        };

        handleUpdateCourseBookEntry({ studentAttendances: newArray });
      }
    },
    [handleUpdateCourseBookEntry, studentAttendances],
  );

  const onStudentAttendanceListChanged = (newStatus: any, id: string) => {
    handleStudentAttendanceChanged({
      status: newStatus as StudentAttendanceStatus,
      studentId: id,
    });
  };

  const toggleListItems: ToggleListItem<typeof StudentAttendanceStatus>[] =
    useMemo(() => {
      return studentAttendances
        ? studentAttendances.map((x) => {
            return {
              value: x.status,
              displayText: getStudentNameLabel(
                students.find((s) => s.id == x.studentId)!,
              ),
              id: x.studentId,
            };
          })
        : [];
    }, [studentAttendances, students]);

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
              <Typography variant="subtitle2">Status</Typography>
            </Box>
            <RadioGroupList
              availableOptionEnum={StudentAttendanceStatus}
              handleChange={function (changedValue: string, id: string): void {
                onStudentAttendanceListChanged(changedValue, id);
              }}
              toggleListItems={toggleListItems}
              scrollable
            />
          </Box>
        </List>
      </AccordionDetails>
    </Accordion>
  );
};
