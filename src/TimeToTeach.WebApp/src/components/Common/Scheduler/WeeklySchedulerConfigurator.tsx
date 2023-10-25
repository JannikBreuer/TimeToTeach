import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Typography,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

import { DayScheduleEntry } from './DayScheduleEntry';

export const WeeklySchedulerConfigurator = () => {
  // Todo: Get configured days for week and display them
  return (
    <Box>
      <Typography variant="h6">Configured Days:</Typography>
      <Box sx={{ my: 2 }}>
        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            Todo: Display day here
          </AccordionSummary>
          <AccordionDetails>
            <DayScheduleEntry courseScheduleEntry={null} />
          </AccordionDetails>
        </Accordion>
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'center' }}>
        <Button variant="contained">Add new Day</Button>
      </Box>
    </Box>
  );
};
