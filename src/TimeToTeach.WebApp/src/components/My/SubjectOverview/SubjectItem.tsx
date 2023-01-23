import {
  Grid,
  Paper,
  Typography,
  List,
  ListItemButton,
  ListItemText,
  Divider,
  Box,
  Skeleton,
  Button,
  Stack,
} from '@mui/material';
import { blue, grey } from '@mui/material/colors';
import { FunctionComponent } from 'react';
import IconButton from '@mui/material/IconButton';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import EditIcon from '@mui/icons-material/Edit';
import AddIcon from '@mui/icons-material/Add';

import { Subject } from '../../../types/my/subject';
import { useClasses } from '../../../hooks/queries/useClasses';
import { useDialog } from '../../../providers/DialogContext';

import { AddClassDialog } from './AddClassDialog';
import { DeleteClassDialog } from './DeleteClassDialog';
import { RenameClassDialog } from './RenameClassDialog';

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
  const {
    data: correspondingClasses,
    isLoading,
    isError,
  } = useClasses(subject.name);

  const { setDialog } = useDialog();

  return (
    <Grid item>
      <Paper elevation={3}>
        <Box sx={{ p: 3 }}>
          <Stack direction="row" justifyContent="space-between" mb={2}>
            <Typography sx={{ color: blue[800] }} variant="h5">
              {subject.name}
            </Typography>
            <Stack direction="row" spacing={0} sx={{ alignItems: 'center' }}>
              <IconButton size="small">
                <EditIcon fontSize="inherit" />
              </IconButton>
              <IconButton size="small">
                <DeleteForeverIcon fontSize="inherit" />
              </IconButton>
            </Stack>
          </Stack>
          <Divider />
          {isLoading ? (
            <Skeleton />
          ) : !isError ? (
            correspondingClasses.length > 0 ? (
              <List>
                {correspondingClasses.map((classEntry) => (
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
                      <IconButton
                        aria-label="delete class"
                        size="small"
                        onClick={() => {
                          setDialog({
                            modalComponent: DeleteClassDialog,
                            params: {
                              className: classEntry.name,
                              correspondingSubjectName: subject.name,
                            },
                          });
                        }}
                      >
                        <DeleteForeverIcon fontSize="inherit" />
                      </IconButton>
                      <IconButton
                        aria-label="rename class"
                        size="small"
                        onClick={() => {
                          setDialog({
                            modalComponent: RenameClassDialog,
                            params: {
                              currentClassName: classEntry.name,
                              correspondingSubjectName: subject.name,
                            },
                          });
                        }}
                      >
                        <EditIcon fontSize="inherit" />
                      </IconButton>
                    </Box>
                  </Box>
                ))}
              </List>
            ) : (
              <Typography>
                Currently no classes added to this subject.
              </Typography>
            )
          ) : (
            <Typography>
              Something went wrong while loading the classes.
            </Typography>
          )}
          <Divider />
          <Box textAlign="center">
            <Button
              endIcon={<AddIcon />}
              sx={{ mt: 3 }}
              variant="contained"
              onClick={() => {
                setDialog({
                  modalComponent: AddClassDialog,
                  params: {
                    correspondingSubjectName: subject.name,
                  },
                });
              }}
            >
              Add Class
            </Button>
          </Box>
        </Box>
      </Paper>
    </Grid>
  );
};
