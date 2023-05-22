import { Box, Grid, Paper, Typography } from '@mui/material';
import { FunctionComponent } from 'react';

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
  );
};
