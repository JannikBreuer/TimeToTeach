import { Box, Divider, List, Paper, Typography } from '@mui/material';
import { blue } from '@mui/material/colors';
import { FunctionComponent } from 'react';

import { ClassDetail } from '../../../types/my/class';

type ClassOverviewProps = {
  classes: ClassDetail[];
};

const classGridAreas = {
  xs: `'className actions'`,
};

const classGridColumns = {
  xs: `4fr 1fr`,
};

export const ClassOverview: FunctionComponent<ClassOverviewProps> = ({
  classes,
}) => {
  return (
    <Box>
      <Paper elevation={3}>
        <Box sx={{ p: 3 }}>
          <Typography sx={{ color: blue[800], mb: 2 }} variant="h5">
            Classes
          </Typography>
          <Divider />
          {classes.length === 0 ? (
            <Box>
              <Typography>
                Currently no classes exist. Feel free to create some classes.
              </Typography>
            </Box>
          ) : (
            <List>
              {classes.map((classEntry) => (
                <Box
                  key={classEntry.name}
                  sx={{
                    display: 'grid',
                    gridTemplateAreas: classGridAreas,
                    gridTemplateColumns: classGridColumns,
                    alignItems: 'center',
                  }}
                >
                  <Box gridArea="className">
                    <Typography>{classEntry.name}</Typography>
                  </Box>
                </Box>
              ))}
            </List>
          )}
        </Box>
      </Paper>
    </Box>
  );
};
