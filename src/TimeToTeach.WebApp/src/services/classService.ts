import {
  CreateClassProps,
  CreateClassResponse,
} from '../hooks/mutation/useCreateClass';
import { DeleteClassProps } from '../hooks/mutation/useDeleteClass';
import { RenameClassProps } from '../hooks/mutation/useRenameClass';
import { httpClient } from '../httpClient';
import { ClassDetail } from '../types/my/class';

const classBaseUrl = '/classes';

// export function getClasses(subjectName: string) {
//   return httpClient.get<ClassOverview[]>(
//     `${subjectBaseUrl}/${subjectName}/classes`,
//   );
// }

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

export function renameClass(props: RenameClassProps) {
  return httpClient.post<ClassDetail>(
    `${classBaseUrl}/${props.currentClassName}/rename`,
    {
      newName: props.newClassName,
    },
  );
}
