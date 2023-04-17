import {
  Alert,
  Avatar,
  Box,
  Container,
  Grid,
  Stack,
  TextField,
} from '@mui/material';
import { FunctionComponent, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';

import { CreateOrUpdateStudent } from '../../../types/my/createOrUpdateStudent';
import { StudentWithClassNames } from '../../../types/my/studentWithClassNames';
import {
  MultiAutoComplete,
  MultiAutoCompleteOption,
} from '../../Common/Autocomplete/MultiAutoComplete';
import { SimpleFormDialog } from '../../Common/Dialog/SimpleFormDialog';

type CreateEditStudentDialogProps = {
  displayedValidationErrorMessage: string | undefined;
  existingClassNames: string[];
  onSubmitStudent: (data: CreateOrUpdateStudent) => void;
  isLoading: boolean;
  dialogTitle: string;
  onClose: () => void;
  currentEditstudent?: StudentWithClassNames;
  selectedClassOptions?: MultiAutoCompleteOption[];
};

export const CreateEditStudentDialog: FunctionComponent<
  CreateEditStudentDialogProps
> = ({
  isLoading,
  dialogTitle,
  onClose,
  onSubmitStudent,
  displayedValidationErrorMessage,
  existingClassNames,
  currentEditstudent,
  selectedClassOptions,
}) => {
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<CreateOrUpdateStudent>();

  console.log(currentEditstudent);

  const multiSelectOptions = useMemo<MultiAutoCompleteOption[]>(
    () =>
      existingClassNames.map((s) => {
        return { label: s, value: s };
      }),
    [existingClassNames],
  );

  const [selectedClasses, setSelectedClasses] = useState<
    MultiAutoCompleteOption[]
  >(selectedClassOptions ?? []);

  const handleStudentSubmit = handleSubmit((data: CreateOrUpdateStudent) => {
    data.relatedClassNames = selectedClasses.map((x) => x.value);

    onSubmitStudent(data);
  });

  return (
    <SimpleFormDialog
      dialogTitle={dialogTitle}
      isLoading={isLoading}
      onClose={onClose}
      onSubmit={handleStudentSubmit}
    >
      <Container>
        <Grid spacing={3} container>
          <Grid sm={12} item>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Avatar />
            </Box>
          </Grid>
          {displayedValidationErrorMessage && (
            <Grid sm={12} item>
              <Alert severity="error">{displayedValidationErrorMessage}</Alert>
            </Grid>
          )}
          <Grid sm={6} item>
            <Stack>
              <TextField
                defaultValue={currentEditstudent?.firstName}
                label="First name"
                variant="standard"
                fullWidth
                {...register('firstName', {
                  required: {
                    value: true,
                    message: 'Please enter a first name.',
                  },
                })}
              />
              {errors.firstName && (
                <Alert severity="error">{errors.firstName.message}</Alert>
              )}
            </Stack>
          </Grid>
          <Grid sm={6} item>
            <Stack>
              <TextField
                defaultValue={currentEditstudent?.lastName}
                label="Last name"
                variant="standard"
                fullWidth
                {...register('lastName', {
                  required: {
                    value: true,
                    message: 'Please enter a last name.',
                  },
                })}
              />
              {errors.lastName && (
                <Alert severity="error">{errors.lastName.message}</Alert>
              )}
            </Stack>
          </Grid>
          <Grid
            sm={12}
            sx={{
              alignItems: 'center',
              display: 'flex',
              justifyContent: 'center',
            }}
            item
          >
            <MultiAutoComplete
              items={multiSelectOptions}
              labelText="Classes"
              placeholderText="Select classes"
              selectedItems={selectedClasses}
              setSelectedItems={setSelectedClasses}
            />
          </Grid>
        </Grid>
      </Container>
    </SimpleFormDialog>
  );
};
