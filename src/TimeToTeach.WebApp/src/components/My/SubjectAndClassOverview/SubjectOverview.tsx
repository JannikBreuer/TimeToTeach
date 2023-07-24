import { Box, Grid, Paper, Skeleton, Typography } from '@mui/material';

import { useSubjects } from '../../../hooks/queries/useSubjects';
import { ContentLoadingError } from '../../Common/Error/ContentLoadingError';

import { SubjectItem } from './SubjectItem';

export const SubjectOverview = () => {
  const {
    data: subjects,
    isLoading: isLoadingSubjects,
    isError: isErrorLoadingSubjects,
  } = useSubjects();

  return (
    <Box>
      <Typography sx={{ color: 'primary.dark', mb: 2 }} variant="h4">
        Subjects:
      </Typography>
      {isLoadingSubjects ? (
        <Skeleton />
      ) : isErrorLoadingSubjects ? (
        <ContentLoadingError errorMessage="Something went wrong while loading the subjects" />
      ) : subjects.length > 0 ? (
        <Grid direction="column" spacing={3} container>
          {subjects.map((subject) => (
            <SubjectItem
              key={subject.name}
              existingSubjectNames={subjects.map((x) => x.name)}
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
            <Typography align="center" variant="h6">
              There are currently no subjects. Feel free to add some subjects to
              your collection!
            </Typography>
          </Box>
        </Paper>
      )}
    </Box>
  );
};
