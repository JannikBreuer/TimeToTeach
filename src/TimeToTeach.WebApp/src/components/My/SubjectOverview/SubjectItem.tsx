import {
  Grid,
  Paper,
  Typography,
  List,
  ListItemButton,
  ListItemText,
  Button,
  Divider,
  Box,
} from '@mui/material';
import { blue } from '@mui/material/colors';
import AddIcon from '@mui/icons-material/Add';
import { FunctionComponent } from 'react';
import IconButton from '@mui/material/IconButton';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import EditIcon from '@mui/icons-material/Edit';

import { Subject } from '../../../types/my/subject';

type SubjectItemProps = {
  subject: Subject;
};

export const SubjectItem: FunctionComponent<SubjectItemProps> = ({
  subject,
}) => {
  return (
    <Grid item>
      <Paper elevation={3}>
        <Box sx={{ p: 3 }}>
          <Typography sx={{ color: blue[800], mb: 3 }} variant="h5">
            {subject.name}
          </Typography>
          <Divider />
          {subject.classes.length > 0 ? (
            <List>
              {subject.classes.map((classEntry) => (
                <Grid key={classEntry.name} container>
                  <Grid xs={10} item>
                    <ListItemButton>
                      <ListItemText primary={classEntry.name} />
                    </ListItemButton>
                  </Grid>
                  <Grid alignItems="flex-end" spacing={2} xs={2} item>
                    <IconButton aria-label="delete class" color="primary">
                      <DeleteForeverIcon />
                    </IconButton>
                    <IconButton aria-label="rename class" color="primary">
                      <EditIcon />
                    </IconButton>
                  </Grid>
                </Grid>
              ))}
            </List>
          ) : (
            <Typography>Currently no classes added to this subject.</Typography>
          )}
          <Divider />
          <Button endIcon={<AddIcon />} sx={{ mt: 3 }} variant="contained">
            Add Class
          </Button>
        </Box>
      </Paper>
    </Grid>
  );
};
