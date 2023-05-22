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
import { FunctionComponent, useEffect, useState } from 'react';
import IconButton from '@mui/material/IconButton';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import EditIcon from '@mui/icons-material/Edit';
import AddIcon from '@mui/icons-material/Add';

import { Subject } from '../../../types/my/subject';
import { useDialog } from '../../../providers/DialogContext';
import { useClassesBySubject } from '../../../hooks/queries/useClassesBySubject';

import { ClassItem } from './ClassItem';
import { RenameSubjectDialog } from './RenameSubjectDialog';
import { DeleteSubjectDialog } from './DeleteSubjectDialog';
import { AddClassToSubjectDialog } from './AddClassToSubjectDialog';

type SubjectItemProps = {
  subject: Subject;
  existingSubjectNames: string[];
  existingClassNames: string[];
};

export const SubjectItem: FunctionComponent<SubjectItemProps> = ({
  subject,
  existingSubjectNames,
  existingClassNames,
}) => {
  const {
    data: existingSubjectClasses,
    isLoading: isLoadingExistingSubjectClasses,
    isError: isErrorLoadingExistingSubjectClasses,
  } = useClassesBySubject(subject.name);

  const { setDialog } = useDialog();

  const [availableClassNames, setAvailableClassNames] = useState<string[]>([]);

  useEffect(() => {
    if (
      !isLoadingExistingSubjectClasses &&
      !isErrorLoadingExistingSubjectClasses
    ) {
      const existingSubjectClassNames = existingSubjectClasses.map(
        (x) => x.name,
      );

      setAvailableClassNames(
        existingClassNames.filter(
          (x) => !existingSubjectClassNames.includes(x),
        ),
      );
    }
  }, [
    isLoadingExistingSubjectClasses,
    isErrorLoadingExistingSubjectClasses,
    existingSubjectClasses,
    existingClassNames,
  ]);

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
          {isLoadingExistingSubjectClasses ? (
            <Skeleton />
          ) : !isErrorLoadingExistingSubjectClasses ? (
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
              disabled={availableClassNames.length === 0}
              endIcon={<AddIcon />}
              sx={{ mt: 3 }}
              variant="contained"
              onClick={() => {
                setDialog({
                  modalComponent: AddClassToSubjectDialog,
                  params: {
                    correspondingSubjectName: subject.name,
                    availableClassNames,
                  },
                });
              }}
            >
              Add Classes
            </Button>
          </Box>
        </Box>
      </Paper>
    </Grid>
  );
};
