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
import { FunctionComponent, useCallback } from 'react';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import AddIcon from '@mui/icons-material/Add';

import { useDialog } from '../../../providers/DialogContext';
import { SimpleFormDialog } from '../../Common/Dialog/SimpleFormDialog';
import { RadioGroupList } from '../../Common/Lists/RadioGroupList';
import { HomeWorkStatus } from '../../../types/my/homework/homeWorkStatus';
import { useCreateCourseBookEntry } from '../../../hooks/mutation/CourseBookEntry/useCreateCourseBookEntry';
import { useUpdateCourseBookEntry } from '../../../hooks/mutation/CourseBookEntry/useUpdateCoruseBookEntry';
import { useCourseBookEntry } from '../../../hooks/queries/CourseBookEntry/useCourseBookEntry';
import { useCourse } from '../../../providers/CourseContext';

type CreateOrEditScheduleEventDialogProps = {
  courseBookEntryId: string | null;
};

export const CreateOrEditCourseBookEntry: FunctionComponent<
  CreateOrEditScheduleEventDialogProps
> = ({ courseBookEntryId }) => {
  const { closeDialog } = useDialog();

  const { currentCourse } = useCourse();

  const {
    isLoading: isLoadingCourseBookEntry,
    isError: errorLoadingCourseBookEntry,
    data: courseBookEntry,
  } = useCourseBookEntry(currentCourse.id, courseBookEntryId);

  const {
    mutate: createCourseBookEntry,
    isLoading: isCreatingCourseBookEntry,
  } = useCreateCourseBookEntry();

  const {
    mutate: updateCourseBookEntry,
    isLoading: isUpdatingCourseBookEntry,
  } = useUpdateCourseBookEntry();

  //   const [studentsWithHomework, setStudentsWithHomework] = useState<
  //     MultiAutoCompleteOption[]
  //   >([]);

  const handleSubmit = () => {
    // Todo
  };

  const handleHomeworkListChange = useCallback(
    (changedValue: string, id: string) => {
      courseBookEntry!.dueHomeworks.map((item) => {
        if (item.homeworkId == id) {
          return { ...item, changedValue };
        }
      });
    },
    [courseBookEntry],
  );

  return (
    <SimpleFormDialog
      dialogTitle="Add event"
      isLoading={
        isLoadingCourseBookEntry ||
        isCreatingCourseBookEntry ||
        isUpdatingCourseBookEntry
      }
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
