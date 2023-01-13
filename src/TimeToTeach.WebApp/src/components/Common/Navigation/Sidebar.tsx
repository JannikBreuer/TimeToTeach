import {
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Paper,
} from '@mui/material';
import { FunctionComponent, PropsWithChildren } from 'react';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import DashboardIcon from '@mui/icons-material/Dashboard';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

export const SideBar: FunctionComponent<PropsWithChildren> = () => {
  return (
    <Paper elevation={3} sx={{ width: '250px', mt: 2, mb: 2, ml: 2 }}>
      <List>
        <ListItemButton>
          <ListItemIcon>
            <DashboardIcon />
          </ListItemIcon>
          <ListItemText primary="Class Overview" />
        </ListItemButton>
        <ListItemButton>
          <ListItemIcon>
            <CalendarMonthIcon />
          </ListItemIcon>
          <ListItemText primary="My Calender" />
        </ListItemButton>
        <ListItemButton>
          <ListItemIcon>
            <AccessTimeIcon />
          </ListItemIcon>
          <ListItemText primary="Timetable" />
        </ListItemButton>
        <ListItemButton>
          <ListItemIcon>
            <FormatListBulletedIcon />
          </ListItemIcon>
          <ListItemText primary="To do" />
        </ListItemButton>
      </List>
    </Paper>
  );
};
