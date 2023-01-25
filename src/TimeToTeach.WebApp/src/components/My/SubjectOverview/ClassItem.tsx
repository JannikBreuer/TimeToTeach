import { Box, ListItemButton, ListItemText, IconButton } from '@mui/material';
import { FunctionComponent } from 'react';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import EditIcon from '@mui/icons-material/Edit';

import { useDialog } from '../../../providers/DialogContext';
import { routes } from '../../../routes';

import { DeleteClassDialog } from './DeleteClassDialog';
import { RenameClassDialog } from './RenameClassDialog';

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
};

export const ClassItem: FunctionComponent<ClassItemProps> = ({
  className,
  subjectName,
  existingClassNames,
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
          href={`${routes.my.root}/${routes.my.subject.root}/${subjectName}/${routes.my.subject.class.root}/${className}/${routes.my.subject.class.details}`}
        >
          <ListItemText primary={className} />
        </ListItemButton>
      </Box>
      <Box gridArea="actions">
        <IconButton
          aria-label="delete class"
          size="small"
          onClick={() => {
            setDialog({
              modalComponent: DeleteClassDialog,
              params: {
                className,
                correspondingSubjectName: subjectName,
              },
            });
          }}
        >
          <DeleteForeverIcon fontSize="inherit" />
        </IconButton>
        <IconButton
          aria-label="rename class"
          size="small"
          onClick={() => {
            setDialog({
              modalComponent: RenameClassDialog,
              params: {
                currentClassName: className,
                correspondingSubjectName: subjectName,
                existingClassNames,
              },
            });
          }}
        >
          <EditIcon fontSize="inherit" />
        </IconButton>
      </Box>
    </Box>
  );
};
