import {
  Alert,
  Box,
  Divider,
  IconButton,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { FunctionComponent } from 'react';
import { useForm } from 'react-hook-form';
import { Dayjs } from 'dayjs';

import { useDialog } from '../../../providers/DialogContext';
import { SimpleFormDialog } from '../../Common/Dialog/SimpleFormDialog';
import { useCreateCourseBookEntry } from '../../../hooks/mutation/CourseBookEntry/useCreateCourseBookEntry';
import { useUpdateCourseBookEntry } from '../../../hooks/mutation/CourseBookEntry/useUpdateCourseBookEntry';
import { useCourseBookEntry } from '../../../hooks/queries/CourseBookEntry/useCourseBookEntry';
import { ContentLoadingError } from '../../Common/Error/ContentLoadingError';
import { BackdropLoadingSpinner } from '../../Common/Loading/BackdropLoadingSpinner';

import { DueHomeworkItem } from './DueHomeworkItem';

type CreateOrEditScheduleEventDialogProps = {
  courseBookEntryId: string | undefined;
  day: Dayjs;
  hour: number;
  courseId: string;
};

type CreateOrEditCourseBookEntryFormData = {
  title: string;
  notes: string | undefined;
};

export const CreateOrEditCourseBookEntryDialog: FunctionComponent<
  CreateOrEditScheduleEventDialogProps
> = ({ courseBookEntryId, day, hour, courseId }) => {
  const isCreating = courseBookEntryId === undefined;

  const { closeDialog } = useDialog();

  const {
    isLoading: isLoadingCourseBookEntry,
    isError: errorLoadingCourseBookEntry,
    data: courseBookEntry,
    fetchStatus,
  } = useCourseBookEntry(courseId, courseBookEntryId);

  const {
    mutate: createCourseBookEntry,
    isLoading: isCreatingCourseBookEntry,
  } = useCreateCourseBookEntry();

  const {
    mutate: updateCourseBookEntry,
    isLoading: isUpdatingCourseBookEntry,
  } = useUpdateCourseBookEntry();

  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<CreateOrEditCourseBookEntryFormData>({});

  const onSubmit = handleSubmit((data) => {
    if (isCreating) {
      createCourseBookEntry({
        courseId,
        date: day,
        hour,
        notes: data.notes,
        title: data.title!,
        // Todo: fill planed homework
        plannedHomeworks: [],
      });
    } else {
      updateCourseBookEntry({
        title: data.title,
        notes: data.notes,
        plannedHomeworks: courseBookEntry!.plannedHomeworks,
        dueHomeworks: courseBookEntry!.dueHomeworks,
        courseBookEntryId: courseBookEntry!.id,
        courseId,
      });
    }
  });

  if (errorLoadingCourseBookEntry) {
    return (
      // This doesn't work quite good, since we are not replacing any root content --> Find a better way
      <ContentLoadingError errorMessage="Something went wrong while loading the course book entry" />
    );
  }

  // This is a weird behavior from react query. Is loading is true if query is disabled. Checkout the following git hub issue:
  // https://github.com/TanStack/query/issues/3584
  if (isLoadingCourseBookEntry && fetchStatus !== 'idle') {
    return <BackdropLoadingSpinner isLoading />;
  }

  return (
    <SimpleFormDialog
      dialogTitle={
        isCreating ? 'Add course book entry' : 'Update course book entry'
      }
      isLoading={isCreatingCourseBookEntry || isUpdatingCourseBookEntry}
      onClose={closeDialog}
      onSubmit={onSubmit}
    >
      <Stack direction="column" spacing={2}>
        <TextField
          defaultValue={courseBookEntry?.title}
          label="Title"
          placeholder="Title..."
          {...register('title', {
            required: {
              value: true,
              message: 'Please enter a title for the homework.',
            },
            maxLength: {
              value: 50,
              message:
                'The entered title is too long. The max length is 50 characters.',
            },
          })}
        />
        {errors.title && <Alert severity="error">{errors.title.message}</Alert>}
        <TextField
          defaultValue={courseBookEntry?.notes}
          label="Notes"
          placeholder="Notes..."
          rows={4}
          multiline
          {...register('notes')}
        />
        {!isCreating &&
          courseBookEntry!.dueHomeworks.map((dueHomework) => (
            <DueHomeworkItem
              key={dueHomework.homeworkId}
              dueHomework={dueHomework}
            />
          ))}
        <Divider />
      </Stack>
    </SimpleFormDialog>
  );
};
