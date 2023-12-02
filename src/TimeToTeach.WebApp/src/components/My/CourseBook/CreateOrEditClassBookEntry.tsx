import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Divider,
  IconButton,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { useCallback } from 'react';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import AddIcon from '@mui/icons-material/Add';

import { useDialog } from '../../../providers/DialogContext';
import { SimpleFormDialog } from '../../Common/Dialog/SimpleFormDialog';
import { RadioGroupList } from '../../Common/Lists/RadioGroupList';
import { HomeWorkStatus } from '../../../types/my/homework/homeWorkStatus';

type CreateOrEditScheduleEventDialog = {
  courseBookEntryId: string;
};

export const CreateOrEditCourseBookEntry = () => {
  const { closeDialog } = useDialog();

  //   const [studentsWithHomework, setStudentsWithHomework] = useState<
  //     MultiAutoCompleteOption[]
  //   >([]);

  const handleSubmit = () => {
    // Todo
  };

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
        <Accordion elevation={0}>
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
              toggleListItems={testListEntries}
              scrollable
            />
          </AccordionDetails>
        </Accordion>
        <Divider />
        <Accordion elevation={0}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h6">Absences</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <RadioGroupList
              availableOptionEnum={HomeWorkStatus}
              handleChange={handleHomeworkListChange}
              maxHeight="400px"
              toggleListItems={testListEntries}
              scrollable
            />
          </AccordionDetails>
        </Accordion>
        <Divider />
        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="h6">New Homeworks:</Typography>
            <IconButton>
              <AddIcon />
            </IconButton>
          </Box>
        </Box>
      </Stack>
    </SimpleFormDialog>
  );
};
