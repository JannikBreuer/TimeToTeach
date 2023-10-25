import { Box, Card, Stack, Switch, Typography } from '@mui/material';
import { useState } from 'react';

import { PersonalContainer } from '../../../components/Common/Container/PersonalContainer';
import { DatePicker } from '../../../components/Common/Picker/DatePicker';
import { WeeklySchedulerConfigurator } from '../../../components/Common/Scheduler/WeeklySchedulerConfigurator';

export const ScheduleConfiguration = () => {
  const [multiWeeklyChecked, setMultiWeeklyChecked] = useState<boolean>();

  return (
    <PersonalContainer title="Configure Schedule">
      <Card sx={{ flexGrow: 2 }}>
        <Box m={2}>
          <Stack direction="column" spacing={1}>
            <Typography sx={{ fontWeight: 'bold' }} variant="body1">
              Start Date:
            </Typography>
            <DatePicker />
          </Stack>
          <Box sx={{ mt: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
              <Stack alignItems="center" direction="row" spacing={1}>
                <Typography>Weekly</Typography>
                <Switch
                  checked={multiWeeklyChecked}
                  onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                    setMultiWeeklyChecked(event.target.checked)
                  }
                />
                <Typography>Multiy Week</Typography>
              </Stack>
            </Box>
            {multiWeeklyChecked ? <Box /> : <WeeklySchedulerConfigurator />}
          </Box>
        </Box>
      </Card>
    </PersonalContainer>
  );
};
