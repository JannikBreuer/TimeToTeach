import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { useCallback, useMemo } from 'react';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

import { useDialog } from '../../../providers/DialogContext';
import { SimpleFormDialog } from '../Dialog/SimpleFormDialog';
import { RadioGroupList, ToggleListItem } from '../Lists/RadioGroupList';
import { HomeWorkStatus } from '../../../types/my/homework/homeWorkStatus';

export const CreateOrEditScheduleEventDialog = () => {
  const { closeDialog } = useDialog();

  //   const [studentsWithHomework, setStudentsWithHomework] = useState<
  //     MultiAutoCompleteOption[]
  //   >([]);

  const handleSubmit = () => {
    // Todo
  };

  const testListEntries: ToggleListItem<typeof HomeWorkStatus>[] = useMemo(
    () => [
      {
        value: HomeWorkStatus.LaterDone,
        name: 'Student1',
      },
      {
        value: HomeWorkStatus.LaterDone,
        name: 'Student2',
      },
      {
        value: HomeWorkStatus.LaterDone,
        name: 'Student3',
      },
      {
        value: HomeWorkStatus.LaterDone,
        name: 'Student4',
      },
      {
        value: HomeWorkStatus.LaterDone,
        name: 'Student5',
      },
      {
        value: HomeWorkStatus.LaterDone,
        name: 'Student6',
      },
      {
        value: HomeWorkStatus.LaterDone,
        name: 'Student7',
      },
      {
        value: HomeWorkStatus.LaterDone,
        name: 'Student8',
      },
      {
        value: HomeWorkStatus.LaterDone,
        name: 'Student9',
      },
      {
        value: HomeWorkStatus.LaterDone,
        name: 'Student10',
      },
      {
        value: HomeWorkStatus.LaterDone,
        name: 'Student11',
      },
    ],
    [],
  );

  const handleHomeworkListChange = useCallback(
    (changedValue: string, name: string) => {
      // testListEntries.filter(x => x.name == )
      testListEntries.map((item) => {
        if (item.name == name) {
          return { ...item, changedValue };
        }
      });
    },
    [testListEntries],
  );

  // Todo: List for HomeWorks

  return (
    <SimpleFormDialog
      dialogTitle="Add event"
      isLoading={false}
      onClose={closeDialog}
      onSubmit={handleSubmit}
    >
      <Stack direction="column" spacing={2}>
        <TextField label="Title" placeholder="Title..." />
        <TextField label="Notes" placeholder="Notes..." rows={4} multiline />
        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h6">
              Homework: Todo: Get Title of Homework
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <RadioGroupList
              availableOptionEnum={HomeWorkStatus}
              handleChange={handleHomeworkListChange}
              maxHeight="400px"
              title="Absences:"
              toggleListItems={testListEntries}
              scrollable
            />
          </AccordionDetails>
        </Accordion>
        <Accordion>
          <AccordionSummary>
            <Typography variant="h6">Absence</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <RadioGroupList
              availableOptionEnum={HomeWorkStatus}
              handleChange={handleHomeworkListChange}
              maxHeight="400px"
              title="Absences:"
              toggleListItems={testListEntries}
              scrollable
            />
          </AccordionDetails>
        </Accordion>
      </Stack>
    </SimpleFormDialog>
  );
};
