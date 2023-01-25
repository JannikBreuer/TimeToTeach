import {
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Paper,
} from '@mui/material';
import { FunctionComponent, PropsWithChildren, useMemo } from 'react';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import DashboardIcon from '@mui/icons-material/Dashboard';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { useLocation } from 'react-router-dom';
import { blue } from '@mui/material/colors';

import { routes } from '../../../routes';

export const SideBar: FunctionComponent<PropsWithChildren> = () => {
  const menuItems = useMemo(() => {
    return [
      {
        text: 'Subject Overview',
        href: `${routes.my.root}/${routes.my.subjects}`,
        icon: <DashboardIcon />,
      },
      {
        text: 'My Calender',
        href: 'Calender',
        icon: <CalendarMonthIcon />,
      },
      {
        text: 'Timetable',
        href: 'Timeable',
        icon: <AccessTimeIcon />,
      },
      {
        text: 'To do',
        href: 'Todo',
        icon: <FormatListBulletedIcon />,
      },
    ];
  }, []);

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
