import {
  Box,
  Button,
  Card,
  IconButton,
  Select,
  Stack,
  Typography,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { FunctionComponent, useState } from 'react';

import { CourseScheduleEntry } from '../../../types/my/courseScheduleEntry';

type DayScheduleEntryProps = {
  courseScheduleEntry: CourseScheduleEntry | null;
};

export const DayScheduleEntry: FunctionComponent<DayScheduleEntryProps> = ({
  courseScheduleEntry,
}) => {
  const isCreationMode = courseScheduleEntry === null;

  return (
    <Box>
      <Card>
        <Box sx={{ m: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            <IconButton color="error" disabled={isCreationMode}>
              <DeleteIcon />
            </IconButton>
          </Box>
          <Stack direction="column" spacing={2}>
            <Typography sx={{ fontWeight: 'bold' }} variant="body1">
              Hours:
            </Typography>
            <Select disabled={!isCreationMode} label="Hours" multiple />
            <Typography sx={{ fontWeight: 'bold' }} variant="body1">
              Day:
            </Typography>
            <Select disabled={!isCreationMode} label="Day" />
          </Stack>
          <Box sx={{ display: 'flex', mt: 2, justifyContent: 'center' }}>
            <Stack direction="row" spacing={1}>
              <Button disabled={!isCreationMode} variant="contained">
                Save
              </Button>

              {isCreationMode && (
                <Button color="error" variant="contained">
                  Cancel
                </Button>
              )}
            </Stack>
          </Box>
        </Box>
      </Card>
    </Box>
  );
};
