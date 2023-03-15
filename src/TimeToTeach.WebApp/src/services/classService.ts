import {
  CreateClassProps,
  CreateClassResponse,
} from '../hooks/mutation/useCreateClass';
import { DeleteClassProps } from '../hooks/mutation/useDeleteClass';
import { UpdateClassProps } from '../hooks/mutation/useUpdateClass';
import { httpClient } from '../httpClient';
import { ClassDetail } from '../types/my/class';
import { ClassWithStudents } from '../types/my/classWithStudents';

const classBaseUrl = '/classes';

export function createClass(props: CreateClassProps) {
  return httpClient.post<CreateClassResponse>(`${classBaseUrl}`, {
    ...props,
  });
}

export function deleteClass(props: DeleteClassProps) {
  return httpClient.delete(`${classBaseUrl}/${props.name}`);
}

export function getClasses() {
  return httpClient.get<ClassDetail[]>(`${classBaseUrl}`);
}

export function updateClass(props: UpdateClassProps) {
  return httpClient.patch<ClassWithStudents>(
    `${classBaseUrl}/${props.currentClassName}`,
    {
      newName: props.newClassName,
      studentIds: props.studentIds,
    },
  );
}
