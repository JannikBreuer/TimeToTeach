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
} from '@mui/material';
import { FunctionComponent, useEffect, useState } from 'react';
import AddIcon from '@mui/icons-material/Add';

import { Subject } from '../../../types/my/subject';
import { useDialog } from '../../../providers/DialogContext';

import { ClassItem } from './ClassItem';
import { RenameSubjectDialog } from './Dialogs/RenameSubjectDialog';
import { DeleteSubjectDialog } from './Dialogs/DeleteSubjectDialog';
import { useCourses } from '../../../hooks/queries/useCourses';
import { ClassDetail } from '../../../types/my/class';

type SubjectItemProps = {
  subject: Subject;
  existingSubjects: Subject[];
  existingClasses: ClassDetail[];
};

export const SubjectItem: FunctionComponent<SubjectItemProps> = ({
  subject,
  existingSubjects,
  existingClasses,
}) => {

  const {
    data: courses,
    isLoading: isLoadingCourses,
    isError: isErrorLoadingCourses
  } = useCourses();


  // Todo get courses and via courses find out which class belongs to which subject

  const { setDialog } = useDialog();

  const [availableClassNames, setAvailableClassNames] = useState<string[]>([]);

  useEffect(() => {
    if (
      !isLoadingCourses
    ) {
      const existingSubjectClassNames = existingSubjectClasses.map(
        (x) => x.name,
      );

      setAvailableClassNames(
        existingClassNames.filter(
          (x) => !existingSubjectClassNames.includes(x),
        ),
      );
    }
  }, [
    isLoadingExistingSubjectClasses,
    isErrorLoadingExistingSubjectClasses,
    existingSubjectClasses,
    existingClassNames,
  ]);

  return (
    <Grid item>
      <Paper elevation={3}>
          <Divider />
          {isLoadingExistingSubjectClasses ? (
            <Skeleton />
          ) : !isErrorLoadingExistingSubjectClasses ? (
            existingSubjectClasses.length > 0 ? (
              <List>
                {existingSubjectClasses.map((classEntry) => (
                  <ClassItem
                    key={classEntry.name}
                    className={classEntry.name}
                    subjectName={subject.name}
                  />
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
              disabled={availableClassNames.length === 0}
              endIcon={<AddIcon />}
              sx={{ mt: 2 }}
              variant="contained"
              onClick={() => {
                setDialog({
                  dialogComponent: AddClassesToSubjectDialog,
                  params: {
                    correspondingSubjectName: subject.name,
                    availableClassNames,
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
  )
