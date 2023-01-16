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
import { FunctionComponent, useCallback, useState } from 'react';
import IconButton from '@mui/material/IconButton';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import EditIcon from '@mui/icons-material/Edit';

import { Subject } from '../../../types/my/subject';

import { AddClassDialog } from './AddClassDialog';

type SubjectItemProps = {
  subject: Subject;
};

const classGridAreas = {
  xs: `'className actions'`,
};

const classGridColumns = {
  xs: `4fr 1fr`,
};

export const SubjectItem: FunctionComponent<SubjectItemProps> = ({
  subject,
}) => {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const onCreateClass = useCallback()

  const closeCreateModal = useCallback(() => {
    setIsCreateModalOpen(false);
  }, [setIsCreateModalOpen]);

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
                <Box
                  key={classEntry.name}
                  sx={{
                    display: 'grid',
                    gridTemplateAreas: classGridAreas,
                    gridTemplateColumns: classGridColumns,
                  }}
                >
                  <Box gridArea="className">
                    <ListItemButton>
                      <ListItemText primary={classEntry.name} />
                    </ListItemButton>
                  </Box>
                  <Box gridArea="actions">
                    <IconButton aria-label="delete class" color="primary">
                      <DeleteForeverIcon />
                    </IconButton>
                    <IconButton aria-label="rename class" color="primary">
                      <EditIcon />
                    </IconButton>
                  </Box>
                </Box>
              ))}
            </List>
          ) : (
            <Typography>Currently no classes added to this subject.</Typography>
          )}
          <Divider />
          <Box textAlign="center">
            <Button
              endIcon={<AddIcon />}
              sx={{ mt: 3 }}
              variant="contained"
              onClick={() => {
                setIsCreateModalOpen(true);
              }}
            >
              Add Class
            </Button>
            <AddClassDialog
              isOpen={isCreateModalOpen}
              onClose={closeCreateModal}
            />
          </Box>
        </Box>
      </Paper>
    </Grid>
  );
};
