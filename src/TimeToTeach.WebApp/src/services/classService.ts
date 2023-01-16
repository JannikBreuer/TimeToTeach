import { CreateClassRequest } from '../hooks/mutation/useCreateClass';
import { DeleteClassArgs } from '../hooks/mutation/useDeleteClass';
import { httpClient } from '../httpClient';
import { ClassOverview } from '../types/my/class';

const subjectBaseUrl = '/subjects';

export function getClasses(subjectName: string) {
  return httpClient.get<ClassOverview[]>(
    `${subjectBaseUrl}/${subjectName}/classes`,
  );
}

export function createClass(args: CreateClassRequest) {
  return httpClient.post<ClassOverview>(
    `${subjectBaseUrl}/${args.subjectName}/classes`,
    {
      ...args,
    },
  );
}

export function deleteClass(args: DeleteClassArgs) {
  return httpClient.delete(
    `${subjectBaseUrl}/${args.subjectName}/classes/${args.name}`,
  );
}
