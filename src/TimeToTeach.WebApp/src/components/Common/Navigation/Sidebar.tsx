import {
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Paper,
} from '@mui/material';
import { FunctionComponent } from 'react';
import { useLocation } from 'react-router-dom';
import { blue } from '@mui/material/colors';

import { LinkBehavior } from '../Links/LinkBehavior';

type MenuItem = {
  text: string;
  href: string;
  icon: JSX.Element;
};

type SideBarProps = {
  menuItems: MenuItem[];
  topInfoBox?: JSX.Element;
};

export const SideBar: FunctionComponent<SideBarProps> = ({
  menuItems,
  topInfoBox,
}) => {
  const { pathname } = useLocation();

  const activeTabStyles = {
    color: blue[500],
  };

  return (
    <Paper elevation={3} sx={{ width: '250px', mt: 2, mb: 2, ml: 2 }}>
      <List>
        {topInfoBox && topInfoBox}
        {menuItems.map((menuItem) => (
          <ListItem
            key={menuItem.href}
            sx={pathname.includes(menuItem.href) ? activeTabStyles : {}}
          >
            <ListItemButton component={LinkBehavior} href={menuItem.href}>
              <ListItemIcon>{menuItem.icon}</ListItemIcon>
              <ListItemText>{menuItem.text}</ListItemText>
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};
