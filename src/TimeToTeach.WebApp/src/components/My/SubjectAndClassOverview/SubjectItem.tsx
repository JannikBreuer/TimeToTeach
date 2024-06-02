import {
  Grid,
  Paper,
  Typography,
  List,
  Divider,
  Box,
  Skeleton,
  Button,
  Stack,
  Tooltip,
  IconButton,
} from '@mui/material';
import { FunctionComponent, useEffect, useState } from 'react';
import AddIcon from '@mui/icons-material/Add';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import EditIcon from '@mui/icons-material/Edit';

import { Subject } from '../../../types/my/subject/subject';
import { useDialog } from '../../../providers/DialogContext';
import { useCourses } from '../../../hooks/queries/Course/useCourses';
import { Course } from '../../../types/my/course/course';
import { ClassGeneralInfo } from '../../../types/my/class/classGeneralInfo';

import { CourseItem } from './CourseItem';
import { RenameSubjectDialog } from './Dialogs/RenameSubjectDialog';
import { DeleteSubjectDialog } from './Dialogs/DeleteSubjectDialog';
import { CreateCoursesDialog } from './Dialogs/CreateCoursesDialog';

type SubjectItemProps = {
  subject: Subject;
  existingSubjects: Subject[];
  existingClasses: ClassGeneralInfo[];
};

export const SubjectItem: FunctionComponent<SubjectItemProps> = ({
  subject,
  existingSubjects,
  existingClasses,
}) => {
  // Not sure if we should get every course in the subject or in the overview? The query is cached so it shouldn't matter.
  const {
    data: courses,
    isPending: isLoadingCourses,
    isError: isErrorLoadingCourses,
  } = useCourses();

  const { setDialog } = useDialog();

  const [availableClasses, setAvailableClasses] = useState<ClassGeneralInfo[]>(
    [],
  );

  const [relatedCourses, setRelatedCourses] = useState<Course[]>([]);

  useEffect(() => {
    if (!isLoadingCourses && !isErrorLoadingCourses) {
      const alreadyExistingCourses = courses.filter(
        (x) => x.subject.id === subject.id,
      );

      setAvailableClasses(
        existingClasses.filter(
          (x) =>
            !alreadyExistingCourses.some(
              (course) => course.class.name == x.name,
            ),
        ),
      );

      setRelatedCourses(alreadyExistingCourses);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    isLoadingCourses,
    isErrorLoadingCourses,
    courses,
    existingClasses,
    subject.id,
  ]);

  return (
    <Grid item>
      <Paper elevation={3}>
        <Box sx={{ p: 3 }}>
          <Stack direction="row" justifyContent="space-between" mb={2}>
            <Typography sx={{ color: 'primary.dark' }} variant="h5">
              {subject.name}
            </Typography>
            <Stack direction="row" spacing={0} sx={{ alignItems: 'center' }}>
              <Tooltip title="Rename subject">
                <IconButton
                  size="small"
                  onClick={() => {
                    setDialog({
                      dialogComponent: RenameSubjectDialog,
                      params: {
                        currentSubjectName: subject.name,
                        existingSubjectNames: existingSubjects.map(
                          (x) => x.name,
                        ),
                      },
                    });
                  }}
                >
                  <EditIcon fontSize="inherit" />
                </IconButton>
              </Tooltip>
              <Tooltip title="Delete subject">
                <IconButton
                  color="error"
                  size="small"
                  onClick={() => {
                    setDialog({
                      dialogComponent: DeleteSubjectDialog,
                      params: {
                        subjectName: subject.name,
                      },
                    });
                  }}
                >
                  <DeleteForeverIcon fontSize="inherit" />
                </IconButton>
              </Tooltip>
            </Stack>
          </Stack>
          <Divider />
          {isLoadingCourses ? (
            <Skeleton />
          ) : !isErrorLoadingCourses ? (
            relatedCourses.length > 0 ? (
              <List>
                {relatedCourses.map((course) => (
                  <CourseItem key={course.class.name} course={course} />
                ))}
              </List>
            ) : (
              <Box my={3}>
                <Typography align="center" variant="h6">
                  Currently no classes are added to this subject.
                </Typography>
              </Box>
            )
          ) : (
            <Typography>
              Something went wrong while loading the classes.
            </Typography>
          )}
          <Divider />
          <Box textAlign="center">
            <Button
              disabled={availableClasses.length === 0}
              endIcon={<AddIcon />}
              sx={{ mt: 2 }}
              variant="contained"
              onClick={() => {
                setDialog({
                  dialogComponent: CreateCoursesDialog,
                  params: {
                    subject,
                    availableClasses,
                  },
                });
              }}
            >
              Add Classes
            </Button>
          </Box>
        </Box>
      </Paper>
    </Grid>
  );
};
