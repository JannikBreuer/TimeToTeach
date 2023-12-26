import {
  Alert,
  Avatar,
  Box,
  Container,
  Grid,
  Stack,
  TextField,
} from '@mui/material';
import { FunctionComponent, useState } from 'react';
import { useForm } from 'react-hook-form';

import { CreateOrUpdateStudent } from '../../../types/my/student/createOrUpdateStudent';
import { StudentWithClassNames } from '../../../types/my/student/studentWithClassNames';
import { MultiAutoComplete } from '../../Common/Autocomplete/MultiAutoComplete';
import { SimpleFormDialog } from '../../Common/Dialog/SimpleFormDialog';
import { ClassGeneralInfo } from '../../../types/my/class/classGeneralInfo';

type CreateEditStudentDialogProps = {
  displayedValidationErrorMessage: string | undefined;
  existingClasses: ClassGeneralInfo[];
  onSubmitStudent: (data: CreateOrUpdateStudent) => void;
  isLoading: boolean;
  dialogTitle: string;
  onClose: () => void;
  currentEditstudent?: StudentWithClassNames;
  preSelectedClasses?: ClassGeneralInfo[];
};

export const CreateEditStudentDialog: FunctionComponent<
  CreateEditStudentDialogProps
> = ({
  isLoading,
  dialogTitle,
  onClose,
  onSubmitStudent,
  displayedValidationErrorMessage,
  existingClasses,
  currentEditstudent,
  preSelectedClasses,
}) => {
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<CreateOrUpdateStudent>();

  const [selectedClasses, setSelectedClasses] = useState<ClassGeneralInfo[]>(
    preSelectedClasses ?? [],
  );

  const handleStudentSubmit = handleSubmit((data: CreateOrUpdateStudent) => {
    data.relatedClassNames = selectedClasses.map((x) => x.name);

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
              getLabel={(item) => item.name}
              items={existingClasses}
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
