import { Dayjs } from 'dayjs';
import { FunctionComponent } from 'react';
import { Box } from '@mui/material';

import { NewPlannedHomework } from '../../../../types/my/homework/newPlannedHomework';
import { CourseSchedule } from '../../../../types/my/schedule/schedule';
import { EditableHomeworkFileList } from '../FileList/EditableHomeworkFileList';

import { PlannedHomeworkEntryBase } from './PlannedHomeworkEntryBase';

type PlannedHomeworkProps = {
  selectedCourseBookEntryDay: Dayjs;
  plannedHomework: NewPlannedHomework;
  activeSchedule: CourseSchedule;
  handlePlannedHomeworkChanged: (plannedHomework: NewPlannedHomework) => void;

  handlePlannedHomeworkDelete: (homeworkId: string) => void;
};

export const NewPlannedHomeworkEntry: FunctionComponent<
  PlannedHomeworkProps
> = ({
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
        handlePlannedHomeworkChanged={(plannedHomework) => {
          handlePlannedHomeworkChanged(plannedHomework as NewPlannedHomework);
        }}
        handlePlannedHomeworkDelete={handlePlannedHomeworkDelete}
        plannedHomework={plannedHomework}
        selectedCourseBookEntryDay={selectedCourseBookEntryDay}
      />

      <EditableHomeworkFileList
        handlePlannedHomeworkChanged={handlePlannedHomeworkChanged}
        plannedHomework={{ ...plannedHomework, files: [] }}
      />
    </Box>
  );
};
