import {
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
import { Dayjs } from 'dayjs';

import { PlannedHomework } from '../../../types/my/homework/plannedHomework';
import { useActiveSchedule } from '../../../hooks/queries/Schedule/useActiveSchedule';
import { ContentLoadingError } from '../../Common/Error/ContentLoadingError';
import { CourseBookEntry } from '../../../types/my/courseBook/courseBookEntry';

import { PlannedHomeworkEntry } from './PlannedHomeworkEntry';
import { NewPlannedHomeworkEntry } from './NewPlannedHomeworkEntry';

type PlannedHomeworksSectionProps = {
  courseId: string;
  plannedHomeworks: PlannedHomework[];
  newPlannedHomeworks: PlannedHomework[];
  handleUpdateCourseBookEntry: (
    updatedEntry: Partial<CourseBookEntry>,
    prevEntry?: CourseBookEntry,
  ) => void;
  selectedCourseBookEntryDay: Dayjs;
};

export const PlannedHomeworksSection: FunctionComponent<
  PlannedHomeworksSectionProps
> = ({
  plannedHomeworks,
  newPlannedHomeworks,
  courseId,
  handleUpdateCourseBookEntry,
  selectedCourseBookEntryDay,
}) => {
  const {
    isLoading: isLoadingActiveSchedule,
    isError: errorLoadingActiveSchedule,
    data: activeSchedule,
  } = useActiveSchedule(courseId);

  const handleAddNewPlannedHomework = useCallback(
    (newPlannedHomework: PlannedHomework) => {
      handleUpdateCourseBookEntry({
        newPlannedHomeworks: [...newPlannedHomeworks, newPlannedHomework],
      });
    },
    [handleUpdateCourseBookEntry, newPlannedHomeworks],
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
        throw new Error('Could not find the homework to update!');
      }
      handleUpdateCourseBookEntry({ plannedHomeworks: newArray });
    },
    [plannedHomeworks, handleUpdateCourseBookEntry],
  );

  const handleNewPlannedHomeworksChange = useCallback(
    (updatedPlannedHomework: PlannedHomework) => {
      const index = newPlannedHomeworks.findIndex(
        (plannedHomework) =>
          plannedHomework.homeworkId === updatedPlannedHomework.homeworkId,
      );

      const newArray = [...newPlannedHomeworks];

      if (index !== -1) {
        newArray[index] = updatedPlannedHomework;
      } else {
        throw new Error('Could not find the homework to update!');
      }
      handleUpdateCourseBookEntry({ newPlannedHomeworks: newArray });
    },
    [newPlannedHomeworks, handleUpdateCourseBookEntry],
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

  const handleNewPlannedHomeworkDelete = useCallback(
    (homeworkId: string) => {
      handleUpdateCourseBookEntry({
        newPlannedHomeworks: newPlannedHomeworks.filter(
          (x) => x.homeworkId != homeworkId,
        ),
      });
    },
    [handleUpdateCourseBookEntry, newPlannedHomeworks],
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
              selectedCourseBookEntryDay={selectedCourseBookEntryDay}
            />
          ))}
          {newPlannedHomeworks?.map((newPlannedHomework) => (
            <PlannedHomeworkEntry
              key={newPlannedHomework.homeworkId}
              activeSchedule={activeSchedule}
              handlePlannedHomeworkChanged={handleNewPlannedHomeworksChange}
              handlePlannedHomeworkDelete={handleNewPlannedHomeworkDelete}
              plannedHomework={newPlannedHomework}
              selectedCourseBookEntryDay={selectedCourseBookEntryDay}
            />
          ))}
          <Divider />
          <NewPlannedHomeworkEntry
            activeSchedule={activeSchedule}
            selectedCourseBookEntryDay={selectedCourseBookEntryDay}
            onSubmit={handleAddNewPlannedHomework}
          />
        </Stack>
      </AccordionDetails>
    </Accordion>
  );
};
