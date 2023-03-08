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

import {
  CreateStudentProps,
  useCreateStudent,
} from '../../../hooks/mutation/useCreateStudent';
import { useDialog } from '../../../providers/DialogContext';
import {
  NOTIFICATION_TYPE,
  useNotification,
} from '../../../providers/NotificationContext';
import { SimpleFormDialog } from '../../Common/Dialog/SimpleFormDialog';
import {
  MultiSelect,
  MultiSelectOption,
} from '../../Common/Select/MultiSelect';

type CreateStudentDialogProps = {
  classNames: string[];
};

export const CreateStudentDialog: FunctionComponent<
  CreateStudentDialogProps
> = ({ classNames }) => {
  const { closeDialog } = useDialog();
  const { createNotification } = useNotification();

  const multiSelectOptions = useMemo<MultiSelectOption[]>(
    () =>
      classNames.map((s) => {
        return { label: s, value: s };
      }),
    [classNames],
  );

  const [selectedClasses, setSelectedClasses] = useState<string[]>([]);

  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<CreateStudentProps>();

  const onSuccess = () => {
    createNotification(
      'Successfully created the student!',
      NOTIFICATION_TYPE.SUCCESS,
    );
    closeDialog();
  };

  const { mutate: createStudent, isLoading } = useCreateStudent({
    onSuccessCallback: onSuccess,
  });

  const onSubmit = handleSubmit((data: CreateStudentProps) => {
    data.classes = selectedClasses.map((x) => x);

    createStudent(data);
  });

  return (
    <SimpleFormDialog
      dialogTitle="Create a new student"
      isLoading={isLoading}
      onClose={closeDialog}
      onSubmit={onSubmit}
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
          <Grid sm={6} item>
            <Stack>
              <TextField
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
            <MultiSelect
              items={multiSelectOptions}
              labelText="Classes"
              selectedItems={selectedClasses}
              setSelectedItems={setSelectedClasses}
            />
          </Grid>
        </Grid>
      </Container>
    </SimpleFormDialog>
  );
};
