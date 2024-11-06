import { Dayjs } from 'dayjs';

import { CreateStudentProps } from '../hooks/mutation/Student/useCreateStudent';
import { DeleteStudentProps } from '../hooks/mutation/Student/useDeleteStudent';
import { DeleteStudentsProps } from '../hooks/mutation/Student/useDeleteStudents';
import { UpdateStudentProps } from '../hooks/mutation/Student/useUpdateStudent';
import { httpClient } from '../httpClient';
import { Student } from '../types/my/student/student';
import { StudentWithClassNames } from '../types/my/student/studentWithClassNames';
import { StudentAttendanceStatus } from '../types/my/student/studentAttendanceStatus';
import { ImportStudentsProps } from '../hooks/mutation/Student/useImportStudents';

const studentBaseUrl = '/students';

export function ImportStudents(props: ImportStudentsProps) {
  return httpClient.post<StudentWithClassNames>(`${studentBaseUrl}/import`, {
    ...props,
  });
}

export function createStudent(props: CreateStudentProps) {
  return httpClient.post<StudentWithClassNames>(studentBaseUrl, {
    ...props,
  });
}

export function getStudentAttendanceStatistic(
  studentId: string,
  courseId: string,
  from: Dayjs,
  to: Dayjs,
) {
  return httpClient.get<Record<StudentAttendanceStatus, number>>(
    `${studentBaseUrl}/${studentId}/attendanceStatistics/courses/${courseId}`,
    {
      params: {
        from: from.formatDateOnly(),
        to: to.formatDateOnly(),
      },
    },
  );
}

export function getStudent(id: string) {
  return httpClient.get<Student>(`${studentBaseUrl}/${id}`);
}

export function getStudentsWithClassNames() {
  return httpClient.get<StudentWithClassNames[]>(studentBaseUrl);
}

export function deleteStudent(props: DeleteStudentProps) {
  return httpClient.delete(`${studentBaseUrl}/${props.studentId}`);
}

export function deleteStudents(props: DeleteStudentsProps) {
  return httpClient.delete(`${studentBaseUrl}`, {
    data: props.studentIds,
  });
}

export function updateStudent(props: UpdateStudentProps) {
  return httpClient.patch<StudentWithClassNames>(
    `${studentBaseUrl}/${props.id}`,
    {
      firstName: props.firstName,
      lastName: props.lastName,
      relatedClassNames: props.relatedClassNames,
    },
  );
}
