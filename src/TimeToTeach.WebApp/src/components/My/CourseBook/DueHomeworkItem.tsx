import { FunctionComponent, useMemo } from 'react';
import {
  Accordion,
  AccordionSummary,
  Typography,
  AccordionDetails,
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

type DueHomeworkItemProps = {
  dueHomework: DueHomework;
  students: Student[];
  handleUpdateDueHomework: (updatedDueHomework: DueHomework) => void;
};

export const DueHomeworkItem: FunctionComponent<DueHomeworkItemProps> = ({
  dueHomework,
  students,
  handleUpdateDueHomework,
}) => {
  const handleHomeworkListChange = (changedValue: string, id: string) => {
    const updatedDueHomework = dueHomework;

    updatedDueHomework.studentHomework = dueHomework.studentHomework.map(
      (item) => {
        if (item.studentId == id) {
          return {
            studentId: item.studentId,
            completionStatus: changedValue as HomeWorkStatus,
          };
        }

        return item;
      },
    );

    handleUpdateDueHomework(updatedDueHomework);
  };

  const toggleListItems: ToggleListItem<typeof HomeWorkStatus>[] =
    useMemo(() => {
      return dueHomework.studentHomework.map((x) => {
        return {
          value: x.completionStatus,
          displayText: getStudentNameLabel(
            students.find((s) => s.id == x.studentId)!,
          ),
          id: x.studentId,
        };
      });
    }, [dueHomework.studentHomework, students]);

  return (
    <Accordion elevation={0}>
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Typography variant="h6">{dueHomework.title}</Typography>
      </AccordionSummary>
      <AccordionDetails>
        <RadioGroupList
          availableOptionEnum={HomeWorkStatus}
          handleChange={handleHomeworkListChange}
          maxHeight="400px"
          toggleListItems={toggleListItems}
          scrollable
        />
      </AccordionDetails>
    </Accordion>
  );
};
