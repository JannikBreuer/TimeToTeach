import { Box, Grid, Paper, Typography } from '@mui/material';
import { FunctionComponent } from 'react';
import { blue } from '@mui/material/colors';

import { Subject } from '../../../types/my/subject';

import { SubjectItem } from './SubjectItem';

type SubjectOverviewProps = {
  subjects: Subject[];
  existingSubjectNames: string[];
  existingClassNames: string[];
};

export const SubjectOverview: FunctionComponent<SubjectOverviewProps> = ({
  subjects,
  existingClassNames,
  existingSubjectNames,
}) => {
  return (
    <Box>
      <Typography sx={{ color: blue[800], mb: 2 }} variant="h4">
        Subjects:
      </Typography>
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
