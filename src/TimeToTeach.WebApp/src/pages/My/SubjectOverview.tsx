import { Box, Button, Grid, Skeleton, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { blue } from '@mui/material/colors';

import { useSubjects } from '../../hooks/queries/useSubjects';
import { SubjectItem } from '../../components/My/SubjectOverview/SubjectItem';
import { ContentLoadingError } from '../../components/Common/Error/ContentLoadingError';

export const SubjectOverview = () => {
  const { data: subjects, isLoading, isError } = useSubjects();

  if (isError) {
    return (
      <ContentLoadingError errorMessage="Something went wrong while loading the subjects" />
    );
  }

  return (
    <Box>
      <Typography align="center" sx={{ mb: 3, color: blue[800] }} variant="h3">
        Subjects
      </Typography>

      {isLoading ? (
        <Skeleton />
      ) : (
        <Box>
          <Box textAlign="right">
            <Button
              className="Tester"
              endIcon={<AddIcon />}
              sx={{ mb: 2 }}
              variant="contained"
            >
              Add subject
            </Button>
          </Box>
          <Grid direction="column" spacing={3} container>
            {subjects.length > 0 ? (
              subjects.map((subject) => (
                <SubjectItem key={subject.name} subject={subject} />
              ))
            ) : (
              <Typography>No subjects available!</Typography>
            )}
          </Grid>
        </Box>
      )}
    </Box>
  );
};
