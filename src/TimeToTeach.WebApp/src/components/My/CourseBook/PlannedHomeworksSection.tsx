import {
  Box,
  Typography,
  Skeleton,
  AccordionSummary,
  Accordion,
  AccordionDetails,
  Stack,
  Divider,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { FunctionComponent, useCallback } from 'react';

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
    <Accordion elevation={0}>
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Typography variant="h6">Planned Homeworks:</Typography>
      </AccordionSummary>
      <AccordionDetails>
        <Stack spacing={2}>
          {plannedHomeworks.map((plannedHomework) => (
            <PlannedHomeworkEntry
              key={plannedHomework.homeworkId}
              activeSchedule={activeSchedule}
              handlePlannedHomeworkChanged={handlePlannedHomeworksChange}
              handlePlannedHomeworkDelete={handlePlannedHomeworkDelete}
              plannedHomework={plannedHomework}
            />
          ))}
          <Divider />
          <NewPlannedHomeworkEntry
            activeSchedule={activeSchedule}
            onSubmit={handleAddNewPlannedHomework}
          />
        </Stack>
      </AccordionDetails>
    </Accordion>
  );
};
