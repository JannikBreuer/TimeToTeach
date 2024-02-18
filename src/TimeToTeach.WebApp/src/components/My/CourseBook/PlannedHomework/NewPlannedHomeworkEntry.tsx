import { Dayjs } from 'dayjs';
import { FunctionComponent } from 'react';

import { NewPlannedHomework } from '../../../../types/my/homework/newPlannedHomework';
import { PlannedHomeworkBase } from '../../../../types/my/homework/plannedHomeworkBase';
import { CourseSchedule } from '../../../../types/my/schedule/schedule';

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
    <PlannedHomeworkEntryBase
      activeSchedule={activeSchedule}
      handlePlannedHomeworkChanged={(plannedHomework: PlannedHomeworkBase) => {
        handlePlannedHomeworkChanged(plannedHomework as NewPlannedHomework);
      }}
      handlePlannedHomeworkDelete={handlePlannedHomeworkDelete}
      plannedHomework={plannedHomework}
      selectedCourseBookEntryDay={selectedCourseBookEntryDay}
    />
  );
};
