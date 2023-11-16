import { InputLabel, Stack, TextField } from '@mui/material';

import { useDialog } from '../../../providers/DialogContext';
import { SimpleFormDialog } from '../Dialog/SimpleFormDialog';
import { ToggleList } from '../ToggleList/ToggleList';

export const CreateOrEditScheduleEventDialog = () => {
  const { closeDialog } = useDialog();

  //   const [studentsWithHomework, setStudentsWithHomework] = useState<
  //     MultiAutoCompleteOption[]
  //   >([]);

  const handleSubmit = () => {
    // Todo
  };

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

        <InputLabel>Absences:</InputLabel>
        <ToggleList falseLabelText="" toggleListItems={} />
        {/* <MultiAutoComplete
          items={}
          labelText="Students with homework"
          placeholderText="Unselect students"
        /> */}
      </Stack>
    </SimpleFormDialog>
  );
};
