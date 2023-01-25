import { Box, Button, Grid, Paper, Skeleton, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { blue } from '@mui/material/colors';
import { useMemo } from 'react';

import { useSubjects } from '../../hooks/queries/useSubjects';
import { SubjectItem } from '../../components/My/SubjectOverview/SubjectItem';
import { ContentLoadingError } from '../../components/Common/Error/ContentLoadingError';
import { AddSubjectDialog } from '../../components/My/SubjectOverview/AddSubjectDialog';
import { useDialog } from '../../providers/DialogContext';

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

  if (isErrorLoadingSubjects) {
    return (
      <ContentLoadingError errorMessage="Something went wrong while loading the subjects" />
    );
  }

  return (
    <Box>
      <Typography align="center" sx={{ mb: 3, color: blue[800] }} variant="h3">
        Subjects
      </Typography>

      {isLoadingSubjects ? (
        <Skeleton />
      ) : (
        <Box>
          <Box textAlign="right">
            <Button
              className="Tester"
              endIcon={<AddIcon />}
              sx={{ mb: 2 }}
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
    </Box>
  );
};
