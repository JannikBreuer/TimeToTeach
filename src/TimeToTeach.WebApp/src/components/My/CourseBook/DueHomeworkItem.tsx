import { FunctionComponent, useCallback, useMemo } from 'react';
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

type DueHomeworkItemProps = {
  dueHomework: DueHomework;
};

export const DueHomeworkItem: FunctionComponent<DueHomeworkItemProps> = ({
  dueHomework,
}) => {
  const handleHomeworkListChange = useCallback(
    (changedValue: string, id: string) => {
      dueHomework.studentHomework.map((item) => {
        if (item.studentId == id) {
          return {
            id: item.studentId,
            completionStatus: changedValue,
          };
        }
      });
    },
    [dueHomework],
  );

  const toggleListItems: ToggleListItem<typeof HomeWorkStatus>[] =
    useMemo(() => {
      return dueHomework.studentHomework.map((x) => {
        return {
          value: x.completionStatus,
          displayText: x.studentId,
          id: x.studentId,
        };
      });
    }, [dueHomework.studentHomework]);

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
