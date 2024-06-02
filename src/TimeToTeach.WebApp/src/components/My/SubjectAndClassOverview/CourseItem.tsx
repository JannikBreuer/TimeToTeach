import { Box, ListItemButton, ListItemText, IconButton } from '@mui/material';
import React, { FunctionComponent } from 'react';
import RemoveIcon from '@mui/icons-material/Remove';
import Tooltip from '@mui/material/Tooltip/Tooltip';

import { useDialog } from '../../../providers/DialogContext';
import { LinkBehavior } from '../../Common/Links/LinkBehavior';
import { Course } from '../../../types/my/course/course';
import { routes } from '../../../routes';

import { DeleteCourseDialog } from './Dialogs/DeleteCourseDialog';

const classGridAreas = {
  xs: `'className actions'`,
};

const classGridColumns = {
  xs: `4fr 1fr`,
};

type CourseItemProps = {
  course: Course;
};

export const CourseItem: FunctionComponent<CourseItemProps> = ({ course }) => {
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
          href={`${routes.my.course.getAbsoluteRootUrl(course.id)}`}
        >
          <ListItemText
            primary={course.class.name}
            sx={{ color: 'primary.dark' }}
          />
        </ListItemButton>
      </Box>
      <Box gridArea="actions">
        <Tooltip title="Remove class">
          <IconButton
            aria-label="Remove class"
            size="small"
            onClick={() => {
              setDialog({
                dialogComponent: DeleteCourseDialog,
                params: {
                  course,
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
