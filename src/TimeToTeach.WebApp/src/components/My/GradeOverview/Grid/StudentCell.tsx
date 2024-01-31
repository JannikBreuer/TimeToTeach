import { FunctionComponent } from 'react';
import { Link } from '@mui/material';

import { Student } from '../../../../types/my/student/student';
import { getStudentNameLabel } from '../../../../helpers/studentHelper';
import { routes } from '../../../../routes';
import { ContentLink } from '../../../Common/Links/ContentLink';

type StudentCellParams = {
  student: Student;
  courseId: string;
};

export const StudentCell: FunctionComponent<StudentCellParams> = ({
  student,
  courseId,
}) => {
  return (
    <ContentLink
      href={routes.my.course.getAbsoluteStudentDetailUrl(courseId, student.id)}
      underline="always"
    >
      {getStudentNameLabel(student)}
    </ContentLink>
  );
};
