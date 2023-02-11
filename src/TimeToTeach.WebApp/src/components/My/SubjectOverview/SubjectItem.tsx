import {
  Grid,
  Paper,
  Typography,
  List,
  Divider,
  Box,
  Skeleton,
  Button,
  Stack,
  Tooltip,
} from '@mui/material';
import { blue } from '@mui/material/colors';
import { FunctionComponent, useMemo } from 'react';
import IconButton from '@mui/material/IconButton';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import EditIcon from '@mui/icons-material/Edit';
import AddIcon from '@mui/icons-material/Add';

import { Subject } from '../../../types/my/subject';
import { useClasses } from '../../../hooks/queries/useClasses';
import { useDialog } from '../../../providers/DialogContext';
import { useClassesBySubject } from '../../../hooks/queries/useClassesBySubject';

import { CreateAddClassDialog } from './CreateAddClassDialog';
import { ClassItem } from './ClassItem';
import { RenameSubjectDialog } from './RenameSubjectDialog';
import { DeleteSubjectDialog } from './DeleteSubjectDialog';

type SubjectItemProps = {
  subject: Subject;
  existingSubjectNames: string[];
};

export const SubjectItem: FunctionComponent<SubjectItemProps> = ({
  subject,
  existingSubjectNames,
}) => {
  const {
    data: classes,
    isLoading: isLoadingClasses,
    isError: isErrorLoadingClasses,
  } = useClasses();
  const {
    data: existingSubjectClasses,
    isLoading: isLoadingExistingSubjectClasses,
    isError: isErrorLoadingExistingSubjectClasses,
  } = useClassesBySubject(subject.name);

  const existingClassNames = useMemo(
    () => (classes ? classes.map((x) => x.name) : []),
    [classes],
  );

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
              <Tooltip title="Rename subject">
                <IconButton
                  size="small"
                  onClick={() => {
                    setDialog({
                      modalComponent: RenameSubjectDialog,
                      params: {
                        currentSubjectName: subject.name,
                        existingSubjectNames,
                      },
                    });
                  }}
                >
                  <EditIcon fontSize="inherit" />
                </IconButton>
              </Tooltip>
              <Tooltip title="Delete subject">
                <IconButton
                  size="small"
                  onClick={() => {
                    setDialog({
                      modalComponent: DeleteSubjectDialog,
                      params: {
                        subjectName: subject.name,
                      },
                    });
                  }}
                >
                  <DeleteForeverIcon fontSize="inherit" />
                </IconButton>
              </Tooltip>
            </Stack>
          </Stack>
          <Divider />
          {isLoadingClasses || isLoadingExistingSubjectClasses ? (
            <Skeleton />
          ) : !isErrorLoadingClasses &&
            !isErrorLoadingExistingSubjectClasses ? (
            existingSubjectClasses.length > 0 ? (
              <List>
                {existingSubjectClasses.map((classEntry) => (
                  <ClassItem
                    key={classEntry.name}
                    className={classEntry.name}
                    existingClassNames={existingClassNames}
                    subjectName={subject.name}
                  />
                ))}
              </List>
            ) : (
              <Box my={3}>
                <Typography align="center" variant="h6">
                  Currently no classes are added to this subject.
                </Typography>
              </Box>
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
                  modalComponent: CreateAddClassDialog,
                  params: {
                    correspondingSubjectName: subject.name,
                    existingClassNames: classes?.map((x) => x.name),
                    existingSubjectClassNames: existingSubjectClasses?.map(
                      (x) => x.name,
                    ),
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
