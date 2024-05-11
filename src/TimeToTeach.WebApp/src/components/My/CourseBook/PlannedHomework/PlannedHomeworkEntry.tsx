import { FunctionComponent } from 'react';
import { Dayjs } from 'dayjs';
import { Box } from '@mui/material';

import { CourseSchedule } from '../../../../types/my/schedule/schedule';
import { UpdatedPlannedHomework } from '../../../../types/my/homework/updatedPlannedHomework';
import { PlannedHomeworkBase } from '../../../../types/my/homework/plannedHomeworkBase';
import { EditableHomeworkFileList } from '../FileList/EditableHomeworkFileList';

import { PlannedHomeworkEntryBase } from './PlannedHomeworkEntryBase';

type PlannedHomeworkProps = {
  selectedCourseBookEntryDay: Dayjs;
  plannedHomework: UpdatedPlannedHomework;
  activeSchedule: CourseSchedule;
  handlePlannedHomeworkChanged: (
    plannedHomework: UpdatedPlannedHomework,
  ) => void;

  handlePlannedHomeworkDelete: (homeworkId: string) => void;
};

export const PlannedHomeworkEntry: FunctionComponent<PlannedHomeworkProps> = ({
  plannedHomework,
  selectedCourseBookEntryDay,
  activeSchedule,
  handlePlannedHomeworkChanged,
  handlePlannedHomeworkDelete,
}) => {
  return (
    <Box>
      <PlannedHomeworkEntryBase
        activeSchedule={activeSchedule}
        handlePlannedHomeworkChanged={(
          plannedHomework: PlannedHomeworkBase,
        ) => {
          handlePlannedHomeworkChanged(
            plannedHomework as UpdatedPlannedHomework,
          );
        }}
        handlePlannedHomeworkDelete={handlePlannedHomeworkDelete}
        plannedHomework={plannedHomework}
        selectedCourseBookEntryDay={selectedCourseBookEntryDay}
      />
      <EditableHomeworkFileList
        handlePlannedHomeworkChanged={handlePlannedHomeworkChanged}
        plannedHomework={plannedHomework}
      />
    </Box>
  );
};
