import { Box, Typography, IconButton, Skeleton } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { FunctionComponent, useCallback, useState } from 'react';

import { PlannedHomework } from '../../../types/my/homework/plannedHomework';
import { useActiveSchedule } from '../../../hooks/queries/Schedule/useActiveSchedule';
import { ContentLoadingError } from '../../Common/Error/ContentLoadingError';
import { CourseBookEntry } from '../../../types/my/courseBook/courseBookEntry';

type PlannedHomeworksSectionProps = {
  courseId: string;
  plannedHomeworks: PlannedHomework[];
  handleUpdateCourseBookEntry: (
    updatedEntry: Partial<CourseBookEntry>,
    prevEntry?: CourseBookEntry,
  ) => void;
};

export const PlannedHomeworksSection: FunctionComponent<
  PlannedHomeworksSectionProps
> = ({ plannedHomeworks, courseId, handleUpdateCourseBookEntry }) => {
  const [isAddingNewPlannedHomework, setIsAddingNewPlannedHomework] =
    useState<boolean>(false);

  const {
    isLoading: isLoadingActiveSchedule,
    isError: errorLoadingActiveSchedule,
    data: activeSchedule,
  } = useActiveSchedule(courseId);

  const handlePlannedHomeworksChange = useCallback(
    (updatedPlannedHomework: PlannedHomework) => {
      const index = plannedHomeworks.findIndex(
        (plannedHomework) =>
          plannedHomework.homeworkId === updatedPlannedHomework.homeworkId,
      );

      const newArray = [...plannedHomeworks];

      if (index !== -1) {
        newArray[index] = updatedPlannedHomework;
      } else {
        // add new planned homework
        newArray.push(updatedPlannedHomework);
      }
      handleUpdateCourseBookEntry({ plannedHomeworks: newArray });
    },
    [plannedHomeworks, handleUpdateCourseBookEntry],
  );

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
