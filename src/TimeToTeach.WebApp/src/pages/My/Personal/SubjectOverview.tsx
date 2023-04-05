import { Box, Button, Grid, Paper, Skeleton, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { useMemo } from 'react';

import { useSubjects } from '../../../hooks/queries/useSubjects';
import { SubjectItem } from '../../../components/My/SubjectOverview/SubjectItem';
import { ContentLoadingError } from '../../../components/Common/Error/ContentLoadingError';
import { AddSubjectDialog } from '../../../components/My/SubjectOverview/AddSubjectDialog';
import { useDialog } from '../../../providers/DialogContext';
import { PersonalContainer } from '../../../components/Common/Container/PersonalContainer';
import { useClasses } from '../../../hooks/queries/useClasses';
import { useStudents } from '../../../hooks/queries/useStudents';

export const SubjectOverview = () => {
  const {
    data: subjects,
    isLoading: isLoadingSubjects,
    isError: isErrorLoadingSubjects,
  } = useSubjects();

  const { setDialog } = useDialog();

  const existingSubjectNames = useMemo(
    () => (subjects ? subjects?.map((x) => x.name) : []),
    [subjects],
  );

  const {
    data: classes,
    isLoading: isLoadingClasses,
    isError: isErrorLoadingClasses,
  } = useClasses();

  const existingClassNames = useMemo(
    () => (classes ? classes.map((x) => x.name) : []),
    [classes],
  );

  const {
    data: students,
    isLoading: isLoadingStudents,
    isError: isErrorLoadingStudents,
  } = useStudents();

  if (
    isErrorLoadingSubjects ||
    isErrorLoadingClasses ||
    isErrorLoadingStudents
  ) {
    return (
      <ContentLoadingError errorMessage="Something went wrong while loading the subjects" />
    );
  }

  return (
    <PersonalContainer title="Subjects">
      {isLoadingSubjects || isLoadingClasses || isLoadingStudents ? (
        <Skeleton />
      ) : (
        <Box>
          <Box sx={{ mb: 1 }} textAlign="right">
            <Button
              className="Tester"
              endIcon={<AddIcon />}
              variant="contained"
              onClick={() => {
                setDialog({
                  modalComponent: AddSubjectDialog,
                  params: {
                    existingSubjectNames: subjects.map((x) => x.name),
                  },
                });
              }}
            >
              Add subject
            </Button>
          </Box>
          {subjects.length > 0 ? (
            <Grid direction="column" spacing={3} container>
              {subjects.map((subject) => (
                <SubjectItem
                  key={subject.name}
                  existingClassNames={existingClassNames}
                  existingStudents={students}
                  existingSubjectNames={existingSubjectNames}
                  subject={subject}
                />
              ))}
            </Grid>
          ) : (
            <Paper elevation={3}>
              {' '}
              <Box
                sx={{
                  p: 3,
                }}
              >
                <Typography align="center">
                  No subjects available. Feel free to add some subjects to your
                  collection!
                </Typography>
              </Box>
            </Paper>
          )}
        </Box>
      )}
    </PersonalContainer>
  );
};
