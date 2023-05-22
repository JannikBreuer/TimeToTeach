import { Box, Button, Grid, Skeleton, Stack } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { useMemo } from 'react';

import { useSubjects } from '../../../hooks/queries/useSubjects';
import { ContentLoadingError } from '../../../components/Common/Error/ContentLoadingError';
import { AddSubjectDialog } from '../../../components/My/SubjectAndClassOverview/AddSubjectDialog';
import { useDialog } from '../../../providers/DialogContext';
import { PersonalContainer } from '../../../components/Common/Container/PersonalContainer';
import { useClasses } from '../../../hooks/queries/useClasses';
import { CreateClassDialog } from '../../../components/My/SubjectAndClassOverview/CreateClassDialog';
import { SubjectOverview } from '../../../components/My/SubjectAndClassOverview/SubjectOverview';
import { ClassOverview } from '../../../components/My/SubjectAndClassOverview/ClassOverview';

export const SubjectAndClassOverview = () => {
  const {
    data: subjects,
    isLoading: isLoadingSubjects,
    isError: isErrorLoadingSubjects,
  } = useSubjects();

  const { setDialog } = useDialog();

  const existingSubjectNames = useMemo(
    () => (subjects ? subjects?.map((x) => x.name) : []),
    [subjects],
  );

  const {
    data: classes,
    isLoading: isLoadingClasses,
    isError: isErrorLoadingClasses,
  } = useClasses();

  const existingClassNames = useMemo(
    () => (classes ? classes.map((x) => x.name) : []),
    [classes],
  );

  if (isErrorLoadingSubjects || isErrorLoadingClasses) {
    return (
      <ContentLoadingError errorMessage="Something went wrong while loading the subjects" />
    );
  }

  return (
    <PersonalContainer title="Subjects & Classes">
      {isLoadingSubjects || isLoadingClasses ? (
        <Skeleton />
      ) : (
        <Box>
          <Box sx={{ mb: 1 }}>
            <Stack
              direction="row"
              spacing={1}
              sx={{ justifyContent: 'flex-end' }}
            >
              <Button
                endIcon={<AddIcon />}
                variant="contained"
                onClick={() => {
                  setDialog({
                    modalComponent: CreateClassDialog,
                    params: {
                      existingSubjectNames,
                      existingClassNames,
                    },
                  });
                }}
              >
                Create Class
              </Button>
              <Button
                endIcon={<AddIcon />}
                variant="contained"
                onClick={() => {
                  setDialog({
                    modalComponent: AddSubjectDialog,
                    params: {
                      existingSubjectNames: subjects.map((x) => x.name),
                    },
                  });
                }}
              >
                Create Subject
              </Button>
            </Stack>
          </Box>
          <Grid direction="row" container>
            <SubjectOverview
              existingClassNames={existingClassNames}
              existingSubjectNames={existingSubjectNames}
              subjects={subjects}
            />
            <ClassOverview classes={classes} />
          </Grid>
        </Box>
      )}
    </PersonalContainer>
  );
};
