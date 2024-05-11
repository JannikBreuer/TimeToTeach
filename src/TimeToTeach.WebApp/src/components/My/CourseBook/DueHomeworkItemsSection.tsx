import { FunctionComponent, useCallback, useMemo } from 'react';
import {
  Accordion,
  AccordionSummary,
  Typography,
  AccordionDetails,
  Box,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

import { DueHomework } from '../../../types/my/homework/dueHomework';
import { HomeWorkStatus } from '../../../types/my/homework/homeWorkStatus';
import {
  RadioGroupList,
  ToggleListItem,
} from '../../Common/Lists/RadioGroupList';
import { Student } from '../../../types/my/student/student';
import { getStudentNameLabel } from '../../../helpers/studentHelper';
import { CourseBookEntry } from '../../../types/my/courseBook/courseBookEntry';
import { getHomeworkStatusDisplayText } from '../../../enum/enumDisplayText';
import { UpdatedCourseBookEntry } from '../../../types/my/courseBook/updatedCourseBookEntry';

import { HomeworkFileList } from './FileList/HomeworkFileList';

type DueHomeworkItemProps = {
  dueHomework: DueHomework;
  students: Student[];
  handleUpdateDueHomework: (updatedDueHomework: DueHomework) => void;
};

const DueHomeworkItem: FunctionComponent<DueHomeworkItemProps> = ({
  dueHomework,
  students,
  handleUpdateDueHomework,
}) => {
  const handleDueItemChange = useCallback(
    (completionStatus: any, studentId: string) => {
      const updatedDueHomework = dueHomework;

      updatedDueHomework.studentHomeworks = dueHomework.studentHomeworks.map(
        (item) => {
          if (item.studentId == studentId) {
            return {
              studentId: item.studentId,
              completionStatus: completionStatus as HomeWorkStatus,
            };
          }

          return item;
        },
      );

      handleUpdateDueHomework(updatedDueHomework);
    },
    [dueHomework, handleUpdateDueHomework],
  );

  const toggleListItems: ToggleListItem<typeof HomeWorkStatus>[] =
    useMemo(() => {
      return dueHomework.studentHomeworks
        ? dueHomework.studentHomeworks.map((x) => {
            return {
              value: x.completionStatus,
              displayText: getStudentNameLabel(
                students.find((s) => s.id == x.studentId)!,
              ),
              id: x.studentId,
            };
          })
        : [];
    }, [dueHomework.studentHomeworks, students]);

  return (
    <Accordion elevation={0}>
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Typography variant="h6">{dueHomework.title}</Typography>
      </AccordionSummary>
      <AccordionDetails>
        <RadioGroupList
          availableOptionEnum={HomeWorkStatus}
          displayTextLabel="Students"
          filterTextLabel="Student filter"
          getEnumDisplayLabel={getHomeworkStatusDisplayText}
          handleChange={(changedValue: string, id: string) =>
            handleDueItemChange(changedValue, id)
          }
          maxHeight="400px"
          toggleListItems={toggleListItems}
          valueLabel="Status"
          scrollable
        />
        <HomeworkFileList files={dueHomework.files} />
      </AccordionDetails>
    </Accordion>
  );
};

type DueHomeworkItemsSectionProps = {
  dueHomeworks: DueHomework[];
  students: Student[];
  handleUpdateCourseBookEntry: (
    updatedEntry: Partial<UpdatedCourseBookEntry>,
    prevEntry?: CourseBookEntry,
  ) => void;
};

export const DueHomeworkItemsSection: FunctionComponent<
  DueHomeworkItemsSectionProps
> = ({ dueHomeworks, students, handleUpdateCourseBookEntry }) => {
  const handleDueHomeworksChange = useCallback(
    (updatedDueHomework: DueHomework) => {
      const index = dueHomeworks.findIndex(
        (dueHomework) =>
          dueHomework.homeworkId === updatedDueHomework.homeworkId,
      );

      const newArray = [...dueHomeworks];

      if (index !== -1) {
        newArray[index] = updatedDueHomework;

        handleUpdateCourseBookEntry({ dueHomeworks: newArray });
      }
    },
    [dueHomeworks, handleUpdateCourseBookEntry],
  );

  return (
    <Box>
      <Accordion elevation={0}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography variant="h6">Due Homeworks:</Typography>
        </AccordionSummary>
        <AccordionDetails>
          {dueHomeworks.map((dueHomework) => (
            <DueHomeworkItem
              key={dueHomework.homeworkId}
              dueHomework={dueHomework}
              handleUpdateDueHomework={handleDueHomeworksChange}
              students={students}
            />
          ))}
        </AccordionDetails>
      </Accordion>
    </Box>
  );
};
