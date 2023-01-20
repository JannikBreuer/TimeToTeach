import {
  CreateClassProps,
  CreateClassResponse,
} from '../hooks/mutation/useCreateClass';
import { DeleteClassProps } from '../hooks/mutation/useDeleteClass';
import { RenameClassProps } from '../hooks/mutation/useRenameClass';
import { httpClient } from '../httpClient';
import { ClassDetail } from '../types/my/class';

const subjectBaseUrl = '/subjects';

// export function getClasses(subjectName: string) {
//   return httpClient.get<ClassOverview[]>(
//     `${subjectBaseUrl}/${subjectName}/classes`,
//   );
// }

export function createClass(props: CreateClassProps) {
  return httpClient.post<CreateClassResponse>(
    `${subjectBaseUrl}/${props.subjectName}/classes`,
    {
      ...props,
    },
  );
}

export function deleteClass(props: DeleteClassProps) {
  return httpClient.delete(
    `${subjectBaseUrl}/${props.subjectName}/classes/${props.name}`,
  );
}

export function getClasses(subjectName: string) {
  return httpClient.get<ClassDetail[]>(
    `${subjectBaseUrl}/${subjectName}/classes`,
  );
}

export function renameClass(props: RenameClassProps) {
  return httpClient.post<ClassDetail>(
    `${subjectBaseUrl}/${props.subjectName}/classes/${props.currentClassName}/rename`,
    {
      newName: props.newClassName,
    },
  );
}
