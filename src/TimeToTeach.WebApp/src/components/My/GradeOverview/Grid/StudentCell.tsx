import { FunctionComponent } from 'react';
import { Link } from '@mui/material';

import { Student } from '../../../../types/my/student/student';
import { getStudentNameLabel } from '../../../../helpers/studentHelper';
import { routes } from '../../../../routes';

type StudentCellParams = {
  student: Student;
  courseId: string;
};

export const StudentCell: FunctionComponent<StudentCellParams> = ({
  student,
  courseId,
}) => {
  return (
    <Link
      href={routes.my.course.getAbsoluteStudentDetailUrl(courseId, student.id)}
      sx={{ color: 'primary.dark' }}
      underline="always"
    >
      {getStudentNameLabel(student)}
    </Link>
  );
};
