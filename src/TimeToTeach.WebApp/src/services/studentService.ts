import { CreateStudentProps } from '../hooks/mutation/Student/useCreateStudent';
import { DeleteStudentProps } from '../hooks/mutation/Student/useDeleteStudent';
import { DeleteStudentsProps } from '../hooks/mutation/Student/useDeleteStudents';
import { UpdateStudentProps } from '../hooks/mutation/Student/useUpdateStudent';
import { httpClient } from '../httpClient';
import { StudentWithClassNames } from '../types/my/student';
import { Student } from '../types/my/studentWithClassNames';

const studentBaseUrl = '/students';

export function createStudent(props: CreateStudentProps) {
  return httpClient.post<StudentWithClassNames>(studentBaseUrl, {
    ...props,
  });
}

export function getStudentsByClass(className: string) {
  return httpClient.get<Student[]>(studentBaseUrl, { params: { className } });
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
