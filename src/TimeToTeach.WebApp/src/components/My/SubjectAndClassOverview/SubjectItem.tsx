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
import { FunctionComponent, useEffect, useState } from 'react';
import AddIcon from '@mui/icons-material/Add';

import { Subject } from '../../../types/my/subject';
import { useDialog } from '../../../providers/DialogContext';

import { ClassItem } from './ClassItem';
import { RenameSubjectDialog } from './Dialogs/RenameSubjectDialog';
import { DeleteSubjectDialog } from './Dialogs/DeleteSubjectDialog';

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
              sx={{ mt: 2 }}
              variant="contained"
              onClick={() => {
                setDialog({
                  dialogComponent: AddClassesToSubjectDialog,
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
  )
