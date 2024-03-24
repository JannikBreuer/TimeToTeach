import {
  Alert,
  Box,
  Button,
  Divider,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { FunctionComponent, useCallback, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import dayjs, { Dayjs } from 'dayjs';
import DeleteIcon from '@mui/icons-material/Delete';

import { useDialog } from '../../../providers/DialogContext';
import { SimpleFormDialog } from '../../Common/Dialog/SimpleFormDialog';
import { useCreateCourseBookEntry } from '../../../hooks/mutation/CourseBookEntry/useCreateCourseBookEntry';
import { useUpdateCourseBookEntry } from '../../../hooks/mutation/CourseBookEntry/useUpdateCourseBookEntry';
import { useCourseBookEntry } from '../../../hooks/queries/CourseBookEntry/useCourseBookEntry';
import { ContentLoadingError } from '../../Common/Error/ContentLoadingError';
import { BackdropLoadingSpinner } from '../../Common/Loading/BackdropLoadingSpinner';
import { useStudentsByClass } from '../../../hooks/queries/Student/useStudentsByClass';
import { Course } from '../../../types/my/course/course';
import { useDueHomeworks } from '../../../hooks/queries/CourseBookEntry/useDueHomeworks';
import { useDeleteCourseBookEntry } from '../../../hooks/mutation/CourseBookEntry/useDeleteCourseBookEntry';
import { StudentAttendanceStatus } from '../../../types/my/student/studentAttendanceStatus';
import { UpdatedCourseBookEntry } from '../../../types/my/courseBook/updatedCourseBookEntry';

import { DueHomeworkItemsSection } from './DueHomeworkItemsSection';
import { StudentAttendancesSection } from './StudentAttendanceSection';
import { PlannedHomeworksSection } from './PlannedHomework/PlannedHomeworksSection';

type CreateOrEditScheduleEventDialogProps = {
  courseBookEntryId: string | undefined;
  day: Dayjs;
  hour: number;
  currentCourse: Course;
};

type CreateOrEditCourseBookEntryFormData = {
  title: string;
  notes: string | undefined;
};

const defaultCourseBookEntry: UpdatedCourseBookEntry = {
  id: '', // Provide a suitable default value or generate a unique ID
  hour: 0,
  date: dayjs(), // Provide a default date or handle this case as needed
  title: '',
  notes: undefined,
  plannedHomeworks: [],
  dueHomeworks: [],
  studentAttendances: [],
  newPlannedHomeworks: [],
};

export const CreateOrEditCourseBookEntryDialog: FunctionComponent<
  CreateOrEditScheduleEventDialogProps
> = ({ courseBookEntryId, day, hour, currentCourse }) => {
  const isCreating = courseBookEntryId === undefined;

  const { closeDialog } = useDialog();

  const {
    isPending: isLoadingCourseBookEntry,
    isError: errorLoadingCourseBookEntry,
    data: courseBookEntry,
    fetchStatus: courseBookEntryFetchStatus,
  } = useCourseBookEntry(currentCourse.id, courseBookEntryId);

  const {
    isPending: isLoadingDueHomeworks,
    isError: errorLoadingDueHomeworks,
    data: loadedDueHomeworks,
    fetchStatus: dueHomeworksFetchStatus,
  } = useDueHomeworks(currentCourse.id, day, hour, isCreating);

  const {
    isPending: isLoadingStudents,
    isError: errorLoadingStudents,
    data: students,
  } = useStudentsByClass(currentCourse.class.name);

  const onSuccessFullyUpdatedOrCreatedCourseBookEntry = () => {
    // It would be good to not close the dialog after creating the course book entry but this comes with problems.
    // For example: we dont know the id of coursebookentry
    closeDialog();
  };

  const {
    mutate: createCourseBookEntry,
    isPending: isCreatingCourseBookEntry,
  } = useCreateCourseBookEntry({
    onSuccessCallback: onSuccessFullyUpdatedOrCreatedCourseBookEntry,
  });

  const onSuccessfullyDeletedCourseBookEntry = () => {
    closeDialog();
  };

  const {
    mutate: deleteCourseBookEntry,
    isPending: isDeletingCourseBookEntry,
  } = useDeleteCourseBookEntry({
    onSuccessCallback: onSuccessfullyDeletedCourseBookEntry,
  });

  const {
    mutate: updateCourseBookEntry,
    isPending: isUpdatingCourseBookEntry,
  } = useUpdateCourseBookEntry({
    onSuccessCallback: onSuccessFullyUpdatedOrCreatedCourseBookEntry,
  });

  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<CreateOrEditCourseBookEntryFormData>({});

  const [updatedCourseBookEntry, setUpdatedCourseBookEntry] =
    useState<UpdatedCourseBookEntry>(defaultCourseBookEntry);

  const handleUpdateCourseBookEntry = useCallback(
    (updatedEntry: Partial<UpdatedCourseBookEntry>) => {
      setUpdatedCourseBookEntry((prevEntry) => ({
        ...prevEntry,
        ...updatedEntry,
      }));
    },
    [],
  );

  // This is a weird behavior from react query. Is loading is true if query is disabled. Checkout the following git hub issue:
  // https://github.com/TanStack/query/issues/3584
  const isLoadingCourseBookEntryActive =
    isLoadingCourseBookEntry && courseBookEntryFetchStatus !== 'idle';

  const isLoadingDueHomeworksActive =
    isLoadingDueHomeworks && dueHomeworksFetchStatus !== 'idle';

  useEffect(() => {
    if (!isLoadingCourseBookEntryActive && !errorLoadingCourseBookEntry) {
      if (courseBookEntry) {
        setUpdatedCourseBookEntry({
          ...courseBookEntry,
          plannedHomeworks: courseBookEntry.plannedHomeworks.map((x) => ({
            ...x,
            existingFiles: x.files,
            newFiles: [],
          })),
          newPlannedHomeworks: [],
        });
      }
    }
  }, [
    courseBookEntry,
    errorLoadingCourseBookEntry,
    isLoadingCourseBookEntryActive,
  ]);

  useEffect(() => {
    if (!isLoadingDueHomeworksActive && !errorLoadingDueHomeworks) {
      if (loadedDueHomeworks) {
        handleUpdateCourseBookEntry({ dueHomeworks: loadedDueHomeworks });
      }
    }
  }, [
    handleUpdateCourseBookEntry,
    loadedDueHomeworks,
    errorLoadingDueHomeworks,
    isLoadingDueHomeworksActive,
  ]);

  const onSubmit = handleSubmit((data) => {
    if (isCreating) {
      createCourseBookEntry({
        courseId: currentCourse.id,
        date: day,
        hour,
        notes: data.notes,
        title: data.title!,
        newPlannedHomeworks: updatedCourseBookEntry.newPlannedHomeworks,
        studentAttendances: updatedCourseBookEntry.studentAttendances,
        dueHomeworks: updatedCourseBookEntry.dueHomeworks,
      });
    } else {
      updateCourseBookEntry({
        title: data.title,
        notes: data.notes,
        studentAttendances: updatedCourseBookEntry.studentAttendances,
        plannedHomeworks: updatedCourseBookEntry.plannedHomeworks,
        newPlannedHomeworks: updatedCourseBookEntry.newPlannedHomeworks,
        dueHomeworks: updatedCourseBookEntry.dueHomeworks,
        courseBookEntryId: courseBookEntry!.id,
        courseId: currentCourse.id,
      });
    }
  });

  if (
    errorLoadingCourseBookEntry ||
    errorLoadingStudents ||
    errorLoadingDueHomeworks
  ) {
    return (
      // Todo: This doesn't work quite good, since we are not replacing any root content --> Find a better way
      <ContentLoadingError errorMessage="Something went wrong while loading the course book entry" />
    );
  }

  if (
    isLoadingStudents ||
    isLoadingCourseBookEntryActive ||
    isLoadingDueHomeworksActive ||
    isDeletingCourseBookEntry
  ) {
    return <BackdropLoadingSpinner isLoading />;
  }

  if (
    isCreating &&
    updatedCourseBookEntry.studentAttendances.length === 0 &&
    students.length > 0
  ) {
    // init student attendances if it is a new coursebookentry
    handleUpdateCourseBookEntry({
      studentAttendances: students.map((x) => {
        return {
          studentId: x.id,
          status: StudentAttendanceStatus.Present,
        };
      }),
    });
  }

  return (
    <SimpleFormDialog
      dialogTitle={
        isCreating ? 'Add course book entry' : 'Update course book entry'
      }
      isLoading={isCreatingCourseBookEntry || isUpdatingCourseBookEntry}
      maxWidth="md"
      onClose={closeDialog}
      onSubmit={onSubmit}
    >
      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
        <Typography>{`(${day.getDayOfWeek()}, ${day.formatDateOnly()}, Hour: ${hour})`}</Typography>
      </Box>
      {!isCreating && (
        <Box sx={{ mb: 2, display: 'flex', flexDirection: 'row-reverse' }}>
          <Button
            color="error"
            startIcon={<DeleteIcon />}
            variant="contained"
            onClick={() =>
              deleteCourseBookEntry({
                courseId: currentCourse.id,
                courseBookEntryId: updatedCourseBookEntry.id,
              })
            }
          >
            Delete Entry
          </Button>
        </Box>
      )}
      <Stack direction="column" spacing={2}>
        <TextField
          defaultValue={courseBookEntry?.title}
          label="Title"
          placeholder="Title..."
          {...register('title', {
            required: {
              value: true,
              message: 'Please enter a title for the lesson.',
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
        <StudentAttendancesSection
          handleUpdateCourseBookEntry={handleUpdateCourseBookEntry}
          studentAttendances={updatedCourseBookEntry.studentAttendances}
          students={students}
        />

        {updatedCourseBookEntry.dueHomeworks?.length > 0 && (
          <DueHomeworkItemsSection
            dueHomeworks={updatedCourseBookEntry.dueHomeworks}
            handleUpdateCourseBookEntry={handleUpdateCourseBookEntry}
            students={students}
          />
        )}

        <PlannedHomeworksSection
          courseId={currentCourse.id}
          handleUpdateCourseBookEntry={handleUpdateCourseBookEntry}
          newPlannedHomeworks={updatedCourseBookEntry.newPlannedHomeworks}
          plannedHomeworks={updatedCourseBookEntry.plannedHomeworks}
          selectedCourseBookEntryDay={day}
        />
        <Divider />
      </Stack>
    </SimpleFormDialog>
  );
};
