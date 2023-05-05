import { Box, ListItemButton, ListItemText, IconButton } from '@mui/material';
import { FunctionComponent } from 'react';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import RemoveIcon from '@mui/icons-material/Remove';
import EditIcon from '@mui/icons-material/Edit';
import Tooltip from '@mui/material/Tooltip/Tooltip';

import { useDialog } from '../../../providers/DialogContext';
import { routes } from '../../../routes';
import { StudentWithClassNames } from '../../../types/my/studentWithClassNames';
import { LinkBehavior } from '../../Common/Links/LinkBehavior';

import { DeleteClassDialog } from './DeleteClassDialog';
import { CreateOrEditClassDialog } from './CreateOrEditClassDialog';
import { RemoveClassFromSubjectDialog } from './RemoveClassFromSubjectDialog';

const classGridAreas = {
  xs: `'className actions'`,
};

const classGridColumns = {
  xs: `4fr 1fr`,
};

type ClassItemProps = {
  className: string;
  subjectName: string;
  existingClassNames: string[];
  existingStudents: StudentWithClassNames[];
};

export const ClassItem: FunctionComponent<ClassItemProps> = ({
  className,
  subjectName,
  existingClassNames,
  existingStudents,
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
          href={`${routes.my.root}/${routes.my.subject.root}/${subjectName}/${routes.my.subject.class.root}/${className}`}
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
                modalComponent: RemoveClassFromSubjectDialog,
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
        <Tooltip title="Delete class">
          <IconButton
            aria-label="delete class"
            size="small"
            onClick={() => {
              setDialog({
                modalComponent: DeleteClassDialog,
                params: {
                  className,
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
                modalComponent: CreateOrEditClassDialog,
                params: {
                  currentClassName: className,
                  existingClassNames,
                  existingStudents,
                },
              });
            }}
          >
            <EditIcon fontSize="inherit" />
          </IconButton>
        </Tooltip>
      </Box>
    </Box>
  );
};
