import SickIcon from '@mui/icons-material/Sick';
import BookIcon from '@mui/icons-material/Book';
import BallotIcon from '@mui/icons-material/Ballot';
import EditIcon from '@mui/icons-material/Edit';
import ChairAltIcon from '@mui/icons-material/ChairAlt';
import { useMemo } from 'react';

import { SideBar } from './Sidebar';

export const ClassSideBar = () => {
  const menuItems = useMemo(() => {
    return [
      {
        text: 'Students and grades list',
        href: `StudentAndGradeList`,
        icon: <BallotIcon />,
      },
      {
        text: 'Class book',
        href: 'Class book',
        icon: <BookIcon />,
      },
      {
        text: 'Homework',
        href: 'Homework',
        icon: <EditIcon />,
      },
      {
        text: 'Absences',
        href: 'Absences',
        icon: <SickIcon />,
      },
      {
        text: 'Seating plan',
        href: 'Seating plan',
        icon: <ChairAltIcon />,
      },
    ];
  }, []);

  return <SideBar menuItems={menuItems} />;
};
