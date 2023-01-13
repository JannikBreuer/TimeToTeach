import { Box, Button, Grid, Skeleton, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { Container } from '@mui/system';

import { useSubjects } from '../../hooks/queries/useSubjects';
import { SubjectItem } from '../../components/My/SubjectOverview/SubjectItem';
import { ContentLoadingError } from '../../components/Common/Error/ContentLoadingError';

export const SubjectOverview = () => {
  const { data: subjects, isLoading, isError } = useSubjects();

  if (isLoading) {
    return <Skeleton />;
  }

  if (isError) {
    return (
      <ContentLoadingError errorMessage="Something went wrong while loading the subjects" />
    );
  }

  return (
    <Box>
      <Grid direction="column" spacing={3} container>
        {subjects.length > 0 ? (
          subjects.map((subject) => (
            <SubjectItem key={subject.name} subject={subject} />
          ))
        ) : (
          <Typography>No subjects available!</Typography>
        )}
        <Button className="Tester" endIcon={<AddIcon />} variant="contained">
          Add new Subject
        </Button>
      </Grid>
    </Box>
  );
};
