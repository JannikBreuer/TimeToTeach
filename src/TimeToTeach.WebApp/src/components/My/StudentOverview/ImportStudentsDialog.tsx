import { FunctionComponent, useState } from 'react';
import { Box, Container, Stack, Typography } from '@mui/material';

import { ClassGeneralInfo } from '../../../types/my/class/classGeneralInfo';
import { StudentWithClassNames } from '../../../types/my/student/studentWithClassNames';
import { SimpleFormDialog } from '../../Common/Dialog/SimpleFormDialog';
import { useDialog } from '../../../providers/DialogContext';
import { MultiAutoComplete } from '../../Common/Autocomplete/MultiAutoComplete';
import { StyledDropzone } from '../../Common/Input/StyledDropzone';

type ImportStudentsDialogProps = {
  existingClasses: ClassGeneralInfo[];
  existingStudents: StudentWithClassNames[];
};

export const ImportStudentsDialog: FunctionComponent<
  ImportStudentsDialogProps
> = ({ existingClasses, existingStudents }) => {
  const { closeDialog } = useDialog();

  const [selectedClasses, setSelectedClasses] = useState<ClassGeneralInfo[]>(
    [],
  );

  return (
    <SimpleFormDialog
      dialogTitle="Import Students"
      isLoading={false}
      onClose={closeDialog}
      onSubmit={() => {}}
    >
      <Container>
        <Stack spacing={2}>
          <MultiAutoComplete
            getLabel={(item) => item.name}
            items={existingClasses}
            labelText="Classes"
            placeholderText="Select classes"
            selectedItems={selectedClasses}
            setSelectedItems={setSelectedClasses}
          />

          <StyledDropzone
            acceptedFiles={{ 'image/*': ['.jpeg', '.jpg', '.png', '.gif'] }}
          />
        </Stack>
      </Container>
    </SimpleFormDialog>
  );
};
