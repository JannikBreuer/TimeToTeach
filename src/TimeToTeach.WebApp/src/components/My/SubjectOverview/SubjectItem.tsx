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

import { AddClassDialog } from './AddClassDialog';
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
    data: correspondingClasses,
    isLoading,
    isError,
  } = useClasses(subject.name);

  const existingClassNames = useMemo(
    () => (correspondingClasses ? correspondingClasses.map((x) => x.name) : []),
    [correspondingClasses],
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
            </Stack>
          </Stack>
          <Divider />
          {isLoading ? (
            <Skeleton />
          ) : !isError ? (
            correspondingClasses.length > 0 ? (
              <List>
                {correspondingClasses.map((classEntry) => (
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
                  modalComponent: AddClassDialog,
                  params: {
                    correspondingSubjectName: subject.name,
                    existingClassNames: correspondingClasses?.map(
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
