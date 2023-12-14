import { Student } from '../types/my/student/student';

export function getStudentNameLabel(student: Student) {
  return `${student.lastName}, ${student.firstName}`;
}
