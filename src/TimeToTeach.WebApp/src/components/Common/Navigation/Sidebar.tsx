import {
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Paper,
} from '@mui/material';
import { FunctionComponent, PropsWithChildren, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { blue } from '@mui/material/colors';

import { routes } from '../../../routes';

type MenuItem = {
  text: string;
  href: string;
  icon: JSX.Element;
};

type SideBarProps = {
  menuItems: MenuItem[];
};

export const SideBar: FunctionComponent<SideBarProps> = ({ menuItems }) => {
  const { pathname } = useLocation();

  const activeTabStyles = {
    color: blue[500],
  };

  return (
    <Paper elevation={3} sx={{ width: '250px', mt: 2, mb: 2, ml: 2 }}>
      <List>
        {menuItems.map((menuItem) => (
          <ListItem
            key={menuItem.href}
            sx={pathname.includes(menuItem.href) ? activeTabStyles : {}}
          >
            <ListItemButton href={menuItem.href}>
              <ListItemIcon>{menuItem.icon}</ListItemIcon>
              <ListItemText>{menuItem.text}</ListItemText>
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};
