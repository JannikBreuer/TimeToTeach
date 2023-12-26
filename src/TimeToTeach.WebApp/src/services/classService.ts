import { CreateClassProps } from '../hooks/mutation/Class/useCreateClass';
import { DeleteClassProps } from '../hooks/mutation/Class/useDeleteClass';
import { UpdateClassProps } from '../hooks/mutation/Class/useUpdateClass';
import { httpClient } from '../httpClient';
import { ClassDetail } from '../types/my/class/class';
import { ClassWithStudents } from '../types/my/class/classWithStudents';
import { Student } from '../types/my/student/student';

const classBaseUrl = '/classes';

export function createClass(props: CreateClassProps) {
  return httpClient.post<ClassWithStudents>(classBaseUrl, {
    ...props,
  });
}

export function deleteClass(props: DeleteClassProps) {
  return httpClient.delete(`${classBaseUrl}/${props.name}`);
}

export function getClasses() {
  return httpClient.get<ClassDetail[]>(`${classBaseUrl}`);
}

export function getClass(className: string) {
  return httpClient.get<ClassDetail>(`${classBaseUrl}/${className}`);
}

export function getStudentsFromClass(className: string) {
  return httpClient.get<Student[]>(`${classBaseUrl}/${className}/students`);
}

export function updateClass(props: UpdateClassProps) {
  return httpClient.patch<ClassWithStudents>(
    `${classBaseUrl}/${props.currentClassName}`,
    {
      newName: props.newClassName,
      studentIds: props.studentIds,
      gradeWeights: props.gradeWeights,
    },
  );
}
