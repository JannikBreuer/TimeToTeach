import { Box, ListItemButton, ListItemText, IconButton } from '@mui/material';
import { FunctionComponent } from 'react';
import RemoveIcon from '@mui/icons-material/Remove';
import Tooltip from '@mui/material/Tooltip/Tooltip';

import { useDialog } from '../../../providers/DialogContext';
import { routes } from '../../../routes';
import { LinkBehavior } from '../../Common/Links/LinkBehavior';

import { RemoveClassFromSubjectDialog } from './Dialogs/RemoveClassFromSubjectDialog';

const classGridAreas = {
  xs: `'className actions'`,
};

const classGridColumns = {
  xs: `4fr 1fr`,
};

type ClassItemProps = {
  className: string;
  subjectName: string;
};

export const ClassItem: FunctionComponent<ClassItemProps> = ({
  className,
  subjectName,
}) => {
  const { setDialog } = useDialog();

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateAreas: classGridAreas,
        gridTemplateColumns: classGridColumns,
        alignItems: 'center',
      }}
    >
      <Box gridArea="className">
        <ListItemButton
          component={LinkBehavior}
          href={`${routes.my.root}/${routes.my.course.getRoot(
            subjectName,
            className,
          )}`}
        >
          <ListItemText primary={className} />
        </ListItemButton>
      </Box>
      <Box gridArea="actions">
        <Tooltip title="Remove class">
          <IconButton
            aria-label="Remove class"
            size="small"
            onClick={() => {
              setDialog({
                dialogComponent: RemoveClassFromSubjectDialog,
                params: {
                  className,
                  correspondingSubjectName: subjectName,
                },
              });
            }}
          >
            <RemoveIcon fontSize="inherit" />
          </IconButton>
        </Tooltip>
      </Box>
    </Box>
  );
};
