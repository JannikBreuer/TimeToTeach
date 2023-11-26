import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Typography,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { FunctionComponent, useCallback, useState } from 'react';

import { CourseSchedule } from '../../../types/my/schedule/schedule';

import { DayScheduleEntry } from './DayScheduleEntry';

type WeeklySchedulerConfiguratorProps = {
  schedule: CourseSchedule;
};

export const WeeklySchedulerConfigurator: FunctionComponent<
  WeeklySchedulerConfiguratorProps
> = ({ schedule }) => {
  const [isAddingNewDay, setIsAddingNewDay] = useState(false);

  const cancelEditModusCallBack = useCallback(
    () => setIsAddingNewDay(false),
    [setIsAddingNewDay],
  );

  return (
    <Box>
      <Typography variant="h6">Configured Days:</Typography>
      <Box sx={{ my: 2 }}>
        {schedule.scheduleEntries.length === 0 && !isAddingNewDay ? (
          <Box>Todo: Show No days added yet message</Box>
        ) : (
          <Box>
            {schedule.scheduleEntries.map((scheduleEntry) => (
              <Accordion key={scheduleEntry.dayOfWeek} elevation={0}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography variant="h6">
                    {scheduleEntry.dayOfWeek}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <DayScheduleEntry
                    cancelEditModus={cancelEditModusCallBack}
                    courseScheduleEntry={scheduleEntry}
                    scheduleId={schedule.id}
                  />
                </AccordionDetails>
              </Accordion>
            ))}
            {isAddingNewDay && (
              <DayScheduleEntry
                alreadyTakenDays={schedule.scheduleEntries.map(
                  (x) => x.dayOfWeek,
                )}
                cancelEditModus={cancelEditModusCallBack}
                courseScheduleEntry={null}
                scheduleId={schedule.id}
              />
            )}
          </Box>
        )}
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'center' }}>
        <Button
          disabled={isAddingNewDay}
          variant="contained"
          onClick={() => setIsAddingNewDay(true)}
        >
          Add new Day
        </Button>
      </Box>
    </Box>
  );
};
