import { Stack, TextField } from '@mui/material';

import { useDialog } from '../../../providers/DialogContext';
import { SimpleFormDialog } from '../Dialog/SimpleFormDialog';
import {
  MultiAutoComplete,
  MultiAutoCompleteOption,
} from '../Autocomplete/MultiAutoComplete';

export const EntryDialog = () => {
  const { closeDialog } = useDialog();

  //   const [studentsWithHomework, setStudentsWithHomework] = useState<
  //     MultiAutoCompleteOption[]
  //   >([]);

  const handleSubmit = () => {
    // Todo
  };

  return (
    <SimpleFormDialog
      dialogTitle="Todo: Find a good title"
      isLoading={false}
      onClose={closeDialog}
      onSubmit={handleSubmit}
    >
      <Stack direction="column">
        <TextField label="Description" placeholder="Description..." multiline />
        {/* <MultiAutoComplete
          items={}
          labelText="Students with homework"
          placeholderText="Unselect students"
        /> */}
      </Stack>
    </SimpleFormDialog>
  );
};
