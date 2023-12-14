import { Alert, Divider, Stack, TextField } from '@mui/material';
import { FunctionComponent, useCallback, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Dayjs } from 'dayjs';

import { useDialog } from '../../../providers/DialogContext';
import { SimpleFormDialog } from '../../Common/Dialog/SimpleFormDialog';
import { useCreateCourseBookEntry } from '../../../hooks/mutation/CourseBookEntry/useCreateCourseBookEntry';
import { useUpdateCourseBookEntry } from '../../../hooks/mutation/CourseBookEntry/useUpdateCourseBookEntry';
import { useCourseBookEntry } from '../../../hooks/queries/CourseBookEntry/useCourseBookEntry';
import { ContentLoadingError } from '../../Common/Error/ContentLoadingError';
import { BackdropLoadingSpinner } from '../../Common/Loading/BackdropLoadingSpinner';
import { useStudentsByClass } from '../../../hooks/queries/Student/useStudentsByClass';
import { Course } from '../../../types/my/course/course';
import { StudentAttendance } from '../../../types/my/student/studentAttendance';
import { DueHomework } from '../../../types/my/homework/dueHomework';
import { PlannedHomework } from '../../../types/my/homework/plannedHomework';

import { DueHomeworkItem } from './DueHomeworkItem';
import { StudentAttendancesSection } from './StudentAttendanceSection';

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

export const CreateOrEditCourseBookEntryDialog: FunctionComponent<
  CreateOrEditScheduleEventDialogProps
> = ({ courseBookEntryId, day, hour, currentCourse }) => {
  const isCreating = courseBookEntryId === undefined;

  const { closeDialog } = useDialog();

  const {
    isLoading: isLoadingCourseBookEntry,
    isError: errorLoadingCourseBookEntry,
    data: courseBookEntry,
    fetchStatus: courseBookEntryFetchStatus,
  } = useCourseBookEntry(currentCourse.id, courseBookEntryId);

  const {
    isLoading: isLoadingStudents,
    isError: errorLoadingStudents,
    data: students,
  } = useStudentsByClass(currentCourse.class.name);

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

  const [studentAttendances, setStudentAttendances] = useState<
    StudentAttendance[]
  >([]);

  const [dueHomeworks, setDueHomeworks] = useState<DueHomework[]>([]);

  const [plannedHomeworks, setPlannedHomeworks] = useState<PlannedHomework[]>(
    [],
  );

  const handleDueHomeworksChange = useCallback(
    (updatedDueHomework: DueHomework) => {
      const index = dueHomeworks.findIndex(
        (dueHomework) =>
          dueHomework.homeworkId === updatedDueHomework.homeworkId,
      );

      const newArray = [...dueHomeworks];

      if (index !== -1) {
        newArray[index] = updatedDueHomework;

        setDueHomeworks(newArray);
      }
    },
    [dueHomeworks],
  );

  // This is a weird behavior from react query. Is loading is true if query is disabled. Checkout the following git hub issue:
  // https://github.com/TanStack/query/issues/3584
  const isLoadingCourseBookEntryActive =
    isLoadingCourseBookEntry && courseBookEntryFetchStatus !== 'idle';

  useEffect(() => {
    if (
      !isLoadingCourseBookEntryActive &&
      !isLoadingStudents &&
      !errorLoadingCourseBookEntry &&
      !errorLoadingStudents
    ) {
      if (!courseBookEntry) {
        setStudentAttendances(
          students.map((x) => {
            return {
              studentId: x.id,
              isPresent: true,
            };
          }),
        );
      } else {
        setDueHomeworks(courseBookEntry.dueHomeworks);
        setStudentAttendances(courseBookEntry.studentAttendances);
        setPlannedHomeworks(courseBookEntry.plannedHomeworks);
      }
    }
  }, [
    courseBookEntry,
    errorLoadingCourseBookEntry,
    errorLoadingStudents,
    isLoadingCourseBookEntryActive,
    isLoadingStudents,
    students,
  ]);

  const handleStudentAttendanceChanged = useCallback(
    (updatedStudentAttendance: StudentAttendance) => {
      const index = studentAttendances.findIndex(
        (studentAttendance) =>
          studentAttendance.studentId === updatedStudentAttendance.studentId,
      );

      const newArray = [...studentAttendances];

      if (index !== -1) {
        newArray[index] = {
          studentId: updatedStudentAttendance.studentId,
          isPresent: updatedStudentAttendance.isPresent,
        };

        setStudentAttendances(newArray);
      }
    },
    [studentAttendances],
  );

  const onSubmit = handleSubmit((data) => {
    if (isCreating) {
      createCourseBookEntry({
        courseId: currentCourse.id,
        date: day,
        hour,
        notes: data.notes,
        title: data.title!,
        plannedHomeworks,
        studentAttendances,
        dueHomeworks,
      });
    } else {
      updateCourseBookEntry({
        title: data.title,
        notes: data.notes,
        studentAttendances,
        plannedHomeworks,
        dueHomeworks,
        courseBookEntryId: courseBookEntry!.id,
        courseId: currentCourse.id,
      });
    }
  });

  if (errorLoadingCourseBookEntry || errorLoadingStudents) {
    return (
      // This doesn't work quite good, since we are not replacing any root content --> Find a better way
      <ContentLoadingError errorMessage="Something went wrong while loading the course book entry" />
    );
  }

  if (isLoadingStudents || isLoadingCourseBookEntryActive) {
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
        <StudentAttendancesSection
          handleUpdateStudentAttendancesChanged={handleStudentAttendanceChanged}
          initialStudentAttendances={studentAttendances}
          students={students}
        />

        {dueHomeworks.map((dueHomework) => (
          <DueHomeworkItem
            key={dueHomework.homeworkId}
            dueHomework={dueHomework}
            handleUpdateDueHomework={handleDueHomeworksChange}
            students={students}
          />
        ))}
        <Divider />
      </Stack>
    </SimpleFormDialog>
  );
};
