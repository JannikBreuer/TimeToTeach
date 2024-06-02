import {
  Box,
  Button,
  Grid,
  IconButton,
  Paper,
  Skeleton,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

import { useSubjects } from '../../../hooks/queries/Subject/useSubjects';
import { ContentLoadingError } from '../../Common/Error/ContentLoadingError';
import { useClasses } from '../../../hooks/queries/Class/useClasses';
import { useDialog } from '../../../providers/DialogContext';
import { AddSubjectDialog } from '../../../components/My/SubjectAndClassOverview/Dialogs/AddSubjectDialog';

import { SubjectItem } from './SubjectItem';

export const SubjectOverview = () => {
  const {
    data: subjects,
    isPending: isLoadingSubjects,
    isError: isErrorLoadingSubjects,
  } = useSubjects();

  const {
    data: classes,
    isPending: isLoadingClasses,
    isError: isErrorLoadingClasses,
  } = useClasses();

  const { setDialog } = useDialog();

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Typography sx={{ color: 'primary.dark' }} variant="h4">
          Subjects:
        </Typography>{' '}
        <IconButton
          color="primary"
          disabled={isLoadingClasses}
          size="small"
          onClick={() => {
            setDialog({
              dialogComponent: AddSubjectDialog,
              params: {
                existingSubjectNames: subjects?.map((x) => x.name),
              },
            });
          }}
        >
          <AddIcon />
        </IconButton>
      </Box>
      {isLoadingSubjects || isLoadingClasses ? (
        <Skeleton />
      ) : isErrorLoadingSubjects || isErrorLoadingClasses ? (
        <ContentLoadingError errorMessage="Something went wrong while loading the classes & subjects" />
      ) : subjects.length > 0 ? (
        <Grid direction="column" spacing={3} container>
          {subjects.map((subject) => (
            <SubjectItem
              key={subject.name}
              existingClasses={classes}
              existingSubjects={subjects}
              subject={subject}
            />
          ))}
        </Grid>
      ) : (
        <Paper elevation={3}>
          {' '}
          <Box
            sx={{
              p: 3,
            }}
          >
            <Typography align="center" variant="h6">
              There are currently no subjects. Feel free to add some subjects to
              your collection!
            </Typography>
          </Box>
        </Paper>
      )}
    </Box>
  );
};
