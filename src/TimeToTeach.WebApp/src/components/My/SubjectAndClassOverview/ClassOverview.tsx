import {
  Box,
  Button,
  Divider,
  IconButton,
  List,
  Paper,
  Skeleton,
  Tooltip,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import EditIcon from '@mui/icons-material/Edit';

import { CreateClassDialog } from '../../../components/My/SubjectAndClassOverview/Dialogs/CreateClassDialog';
import { useDialog } from '../../../providers/DialogContext';
import { useClasses } from '../../../hooks/queries/Class/useClasses';
import { useSubjects } from '../../../hooks/queries/Subject/useSubjects';
import { useStudents } from '../../../hooks/queries/Student/useStudents';

import { EditClassDialog } from './Dialogs/EditClassDialog';
import { DeleteClassDialog } from './Dialogs/DeleteClassDialog';

const classGridAreas = {
  xs: `'className actions'`,
};

const classGridColumns = {
  xs: `4fr 1fr`,
};

export const ClassOverview = () => {
  const {
    data: classes,
    isPending: isLoadingClasses,
    isError: isErrorLoadingClasses,
  } = useClasses();

  const {
    data: subjects,
    isPending: isLoadingSubjects,
    isError: isErrorLoadingSubjects,
  } = useSubjects();

  const {
    data: students,
    isPending: isLoadingStudents,
    isError: isErrorLoadingStudents,
  } = useStudents();

  const { setDialog } = useDialog();

  const existingClassNames = classes?.map((x) => x.name);

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Typography sx={{ color: 'primary.dark' }} variant="h4">
          Classes:
        </Typography>{' '}
        <IconButton
          color="primary"
          disabled={isLoadingClasses}
          size="small"
          onClick={() => {
            setDialog({
              dialogComponent: CreateClassDialog,
              params: {
                existingSubjectNames: subjects?.map((x) => x.name),
                existingClassNames,
                existingStudents: students,
              },
            });
          }}
        >
          <AddIcon />
        </IconButton>
      </Box>
      <Paper elevation={3}>
        <Box sx={{ p: 3 }}>
          <Typography sx={{ color: 'primary.dark', mb: 2 }} variant="h5">
            Classes
          </Typography>
          <Divider />
          {isLoadingClasses || isLoadingSubjects || isLoadingStudents ? (
            <Skeleton />
          ) : isErrorLoadingClasses ||
            isErrorLoadingSubjects ||
            isErrorLoadingStudents ? (
            <Typography>Something went bad while loading classes.</Typography>
          ) : classes.length === 0 ? (
            <Box
              sx={{
                p: 3,
              }}
            >
              <Typography align="center" variant="h6">
                There are currently no class. Feel free to create some classes.
              </Typography>
            </Box>
          ) : (
            <List>
              {classes.map((classEntry) => (
                <Box
                  key={classEntry.name}
                  sx={{
                    display: 'grid',
                    gridTemplateAreas: classGridAreas,
                    gridTemplateColumns: classGridColumns,
                    alignItems: 'center',
                  }}
                >
                  <Box gridArea="className">
                    <Typography>{classEntry.name}</Typography>
                  </Box>
                  <Box gridArea="actions">
                    <Tooltip title="Delete class">
                      <IconButton
                        aria-label="Delete class"
                        size="small"
                        onClick={() => {
                          setDialog({
                            dialogComponent: DeleteClassDialog,
                            params: {
                              className: classEntry.name,
                            },
                          });
                        }}
                      >
                        <DeleteForeverIcon fontSize="inherit" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Edit class">
                      <IconButton
                        aria-label="Edit class"
                        size="small"
                        onClick={() => {
                          setDialog({
                            dialogComponent: EditClassDialog,
                            params: {
                              editClass: classEntry,
                              existingClasses: classes,
                              existingStudents: students,
                            },
                          });
                        }}
                      >
                        <EditIcon fontSize="inherit" />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </Box>
              ))}
            </List>
          )}
          <Divider />
          <Box textAlign="center">
            <Button
              endIcon={<AddIcon />}
              sx={{ mt: 2 }}
              variant="contained"
              onClick={() => {
                setDialog({
                  dialogComponent: CreateClassDialog,
                  params: {
                    existingSubjectNames: subjects?.map((x) => x.name),
                    existingClassNames,
                    existingStudents: students,
                  },
                });
              }}
            >
              Create Class
            </Button>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};
