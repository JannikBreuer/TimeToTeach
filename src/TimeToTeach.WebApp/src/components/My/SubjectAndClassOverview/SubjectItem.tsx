import {
  Grid,
  Paper,
  Typography,
  Divider,
  Box,
  Stack,
  Tooltip,
} from '@mui/material';
import { FunctionComponent } from 'react';
import IconButton from '@mui/material/IconButton';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import EditIcon from '@mui/icons-material/Edit';

import { Subject } from '../../../types/my/subject';
import { useDialog } from '../../../providers/DialogContext';

import { RenameSubjectDialog } from './Dialogs/RenameSubjectDialog';
import { DeleteSubjectDialog } from './Dialogs/DeleteSubjectDialog';

type SubjectItemProps = {
  subject: Subject;
  existingSubjectNames: string[];
};

export const SubjectItem: FunctionComponent<SubjectItemProps> = ({
  subject,
  existingSubjectNames,
}) => {
  const { setDialog } = useDialog();

  return (
    <Grid item>
      <Paper elevation={3}>
        <Box sx={{ p: 3 }}>
          <Stack direction="row" justifyContent="space-between" mb={2}>
            <Typography sx={{ color: 'primary.dark' }} variant="h5">
              {subject.name}
            </Typography>
            <Stack direction="row" spacing={0} sx={{ alignItems: 'center' }}>
              <Tooltip title="Rename subject">
                <IconButton
                  size="small"
                  onClick={() => {
                    setDialog({
                      dialogComponent: RenameSubjectDialog,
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
                      dialogComponent: DeleteSubjectDialog,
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
        </Box>
      </Paper>
    </Grid>
  );
};
