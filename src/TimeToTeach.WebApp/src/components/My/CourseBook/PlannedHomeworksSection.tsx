import { Box, Typography, IconButton } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { FunctionComponent, useState } from 'react';

import { PlannedHomework } from '../../../types/my/homework/plannedHomework';

type PlannedHomeworksSectionProps = {
  plannedHomeworks: PlannedHomework[];
};

export const PlannedHomeworksSection: FunctionComponent<
  PlannedHomeworksSectionProps
> = ({ plannedHomeworks }) => {
  const [isAddingNewPlannedHomework, setIsAddingNewPlannedHomework] =
    useState<boolean>(false);

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography variant="h6">New Homeworks:</Typography>
        <IconButton
          disabled={isAddingNewPlannedHomework}
          onClick={() => setIsAddingNewPlannedHomework(true)}
        >
          <AddIcon />
        </IconButton>
      </Box>
      {isAddingNewPlannedHomework && (
        <Box>
          <Typography>Is adding new Planned Homework</Typography>
        </Box>
      )}
    </Box>
  );
};
