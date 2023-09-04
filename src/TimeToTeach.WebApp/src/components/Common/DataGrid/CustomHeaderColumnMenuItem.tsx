import { MenuItem, ListItemIcon, ListItemText } from '@mui/material';
import { GridColumnMenuItemProps } from '@mui/x-data-grid';
import { ReactNode } from 'react';

type CustomGridColumnMenuItemProps = GridColumnMenuItemProps & {
  icon: ReactNode;
};

export function CustomHeaderColumnMenuItem(
  props: CustomGridColumnMenuItemProps,
) {
  const { displayText, clickHandler, icon } = props;

  return (
    <MenuItem onClick={clickHandler}>
      <ListItemIcon>{icon}</ListItemIcon>
      <ListItemText>{displayText}</ListItemText>
    </MenuItem>
  );
}
