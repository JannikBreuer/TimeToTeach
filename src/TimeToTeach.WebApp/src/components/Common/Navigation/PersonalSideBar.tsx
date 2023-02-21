import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import DashboardIcon from '@mui/icons-material/Dashboard';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PeopleIcon from '@mui/icons-material/People';
import { useMemo } from 'react';

import { routes } from '../../../routes';

import { SideBar } from './Sidebar';

export const PersonalSideBar = () => {
  const menuItems = useMemo(() => {
    return [
      {
        text: 'Subject Overview',
        href: `${routes.my.personal.subjects}`,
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
      {
        text: 'Students',
        href: 'Students',
        icon: <PeopleIcon />,
      },
    ];
  }, []);

  return <SideBar menuItems={menuItems} />;
};
