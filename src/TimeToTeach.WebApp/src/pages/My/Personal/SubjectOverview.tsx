import {
  Box,
  Button,
  Grid,
  Paper,
  Skeleton,
  Stack,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { useMemo } from 'react';

import { useSubjects } from '../../../hooks/queries/useSubjects';
import { SubjectItem } from '../../../components/My/SubjectOverview/SubjectItem';
import { ContentLoadingError } from '../../../components/Common/Error/ContentLoadingError';
import { AddSubjectDialog } from '../../../components/My/SubjectOverview/AddSubjectDialog';
import { useDialog } from '../../../providers/DialogContext';
import { PersonalContainer } from '../../../components/Common/Container/PersonalContainer';
import { useClasses } from '../../../hooks/queries/useClasses';
import { CreateClassDialog } from '../../../components/My/SubjectOverview/CreateClassDialog';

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

  if (isErrorLoadingSubjects || isErrorLoadingClasses) {
    return (
      <ContentLoadingError errorMessage="Something went wrong while loading the subjects" />
    );
  }

  return (
    <PersonalContainer title="Subjects & Classes">
      {isLoadingSubjects || isLoadingClasses ? (
        <Skeleton />
      ) : (
        <Box>
          <Box sx={{ mb: 1 }}>
            <Stack
              direction="row"
              spacing={1}
              sx={{ justifyContent: 'flex-end' }}
            >
              <Button
                endIcon={<AddIcon />}
                variant="contained"
                onClick={() => {
                  setDialog({
                    modalComponent: CreateClassDialog,
                    params: {
                      existingSubjectNames,
                      existingClassNames,
                    },
                  });
                }}
              >
                Create Class
              </Button>
              <Button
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
                Create Subject
              </Button>
            </Stack>
          </Box>
          {subjects.length > 0 ? (
            <Grid direction="column" spacing={3} container>
              {subjects.map((subject) => (
                <SubjectItem
                  key={subject.name}
                  existingClassNames={existingClassNames}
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
