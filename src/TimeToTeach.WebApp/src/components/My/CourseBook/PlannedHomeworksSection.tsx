import { Box, Typography, IconButton, Skeleton } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { FunctionComponent, useCallback, useState } from 'react';

import { PlannedHomework } from '../../../types/my/homework/plannedHomework';
import { useActiveSchedule } from '../../../hooks/queries/Schedule/useActiveSchedule';
import { ContentLoadingError } from '../../Common/Error/ContentLoadingError';
import { CourseBookEntry } from '../../../types/my/courseBook/courseBookEntry';

import { PlannedHomeworkEntry } from './PlannedHomeworkEntry';
import { NewPlannedHomeworkEntry } from './NewPlannedHomeworkEntry';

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

  const handleAddNewPlannedHomework = useCallback(
    (newPlannedHomework: PlannedHomework) => {
      handleUpdateCourseBookEntry({
        plannedHomeworks: [...plannedHomeworks, newPlannedHomework],
      });

      setIsAddingNewPlannedHomework(false);
    },
    [handleUpdateCourseBookEntry, plannedHomeworks],
  );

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

  const handlePlannedHomeworkDelete = useCallback(
    (homeworkId: string) => {
      handleUpdateCourseBookEntry({
        plannedHomeworks: plannedHomeworks.filter(
          (x) => x.homeworkId != homeworkId,
        ),
      });
    },
    [handleUpdateCourseBookEntry, plannedHomeworks],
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
        <NewPlannedHomeworkEntry
          activeSchedule={activeSchedule}
          onCancleCreateNewPlannedHomeworkEntry={() =>
            setIsAddingNewPlannedHomework(false)
          }
          onSubmit={handleAddNewPlannedHomework}
        />
      )}
      {plannedHomeworks.map((plannedHomework) => (
        <PlannedHomeworkEntry
          key={plannedHomework.homeworkId}
          activeSchedule={activeSchedule}
          handlePlannedHomeworkChanged={handlePlannedHomeworksChange}
          handlePlannedHomeworkDelete={handlePlannedHomeworkDelete}
          plannedHomework={plannedHomework}
        />
      ))}
    </Box>
  );
};
