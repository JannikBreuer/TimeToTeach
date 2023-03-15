import { CreateStudentProps } from '../hooks/mutation/useCreateStudent';
import { DeleteStudentProps } from '../hooks/mutation/useDeleteStudent';
import { UpdateStudentProps } from '../hooks/mutation/useUpdateStudent';
import { httpClient } from '../httpClient';
import { Student } from '../types/my/student';

const studentBaseUrl = '/students';

export function createStudent(props: CreateStudentProps) {
  return httpClient.post<Student>(studentBaseUrl, {
    ...props,
  });
}

export function getStudents() {
  return httpClient.get<Student[]>(studentBaseUrl);
}

export function deleteStudent(props: DeleteStudentProps) {
  return httpClient.delete(`${studentBaseUrl}/${props.studentId}`);
}

export function updateStudent(props: UpdateStudentProps) {
  return httpClient.patch<Student>(`${studentBaseUrl}/${props.id}`, {
    firstName: props.firstName,
    lastName: props.lastName,
    relatedClassNames: props.relatedClassNames,
  });
}
