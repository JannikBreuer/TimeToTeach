import SickIcon from '@mui/icons-material/Sick';
import BookIcon from '@mui/icons-material/Book';
import BallotIcon from '@mui/icons-material/Ballot';
import EditIcon from '@mui/icons-material/Edit';
import ChairAltIcon from '@mui/icons-material/ChairAlt';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { FunctionComponent, useMemo } from 'react';
import { Divider, Typography, Box, Card, CardContent } from '@mui/material';

import { routes } from '../../../routes';
import { useCourse } from '../../../providers/CourseContext';

import { SideBar } from './Sidebar';

type InfoBoxProps = {
  className: string;
  subjectName: string;
};

const InfoBox: FunctionComponent<InfoBoxProps> = ({
  className,
  subjectName,
}) => {
  return (
    <Box>
      <Divider />
      <Box sx={{ marginX: 1 }}>
        <Card
          sx={{
            paddingY: 2,
            marginY: 2,
            backgroundColor: 'primary.dark',
            color: 'white',
          }}
        >
          <CardContent>
            <Typography variant="h6">Info:</Typography>
            <Box marginLeft={2}>
              <Typography variant="body2">Class: {className} </Typography>
              <Typography variant="body2">Subject: {subjectName} </Typography>
            </Box>
          </CardContent>
        </Card>
      </Box>
      <Divider />
    </Box>
  );
};

export const CourseSideBar = () => {
  const { currentCourse } = useCourse();

  const menuItems = useMemo(() => {
    return [
      {
        text: 'Grades',
        href: `${routes.my.course.grades}`,
        icon: <BallotIcon />,
      },
      {
        text: 'Course book',
        href: `${routes.my.course.courseBook}`,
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
      {
        text: 'Go back',
        href: `${routes.my.root}/${routes.my.personal.root}`,
        icon: <ArrowBackIcon />,
      },
    ];
  }, []);

  return (
    <SideBar
      menuItems={menuItems}
      topInfoBox={
        <InfoBox
          className={currentCourse.class.name}
          subjectName={currentCourse.subject.name}
        />
      }
    />
  );
};
