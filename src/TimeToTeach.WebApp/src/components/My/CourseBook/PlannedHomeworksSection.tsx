import { Box, Typography, IconButton, Skeleton } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { FunctionComponent, useState } from 'react';

import { PlannedHomework } from '../../../types/my/homework/plannedHomework';
import { useActiveSchedule } from '../../../hooks/queries/Schedule/useActiveSchedule';
import { ContentLoadingError } from '../../Common/Error/ContentLoadingError';

type PlannedHomeworksSectionProps = {
  courseId: string;
  plannedHomeworks: PlannedHomework[];
  handleAddNewPlannedHomework: (newPlannedHomework: PlannedHomework) => void;
  handleUpdatePlannedHomework: (
    updatedPlannedHomework: PlannedHomework,
  ) => void;
};

export const PlannedHomeworksSection: FunctionComponent<
  PlannedHomeworksSectionProps
> = ({ plannedHomeworks, courseId }) => {
  const [isAddingNewPlannedHomework, setIsAddingNewPlannedHomework] =
    useState<boolean>(false);

  const {
    isLoading: isLoadingActiveSchedule,
    isError: errorLoadingActiveSchedule,
    data: activeSchedule,
  } = useActiveSchedule(courseId);

  if (errorLoadingActiveSchedule) {
    return (
      <ContentLoadingError errorMessage="Failed to load active schedule" />
    );
  }

  if (isLoadingActiveSchedule) {
    return <Skeleton />;
  }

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
      {plannedHomeworks.map((plannedHomework) => (
        <Box key={plannedHomework.homeworkId}>
          <Typography>{plannedHomework.title}</Typography>
        </Box>
      ))}
    </Box>
  );
};
