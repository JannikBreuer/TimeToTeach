import { RenameSubjectProps } from '../hooks/mutation/useRenameSubject';
import { httpClient } from '../httpClient';
import { Subject } from '../types/my/subject';

const subjectBaseUrl = '/subjects';

export function getSubjects() {
  return httpClient.get<Subject[]>(subjectBaseUrl);
}

export function createSubject(name: string) {
  return httpClient.post<Subject>(subjectBaseUrl, {
    name,
  });
}

export function deleteSubject(name: string) {
  return httpClient.delete(`${subjectBaseUrl}/${name}`);
}

export function renameSubject(props: RenameSubjectProps) {
  return httpClient.post<Subject>(
    `${subjectBaseUrl}/${props.currentSubjectName}/rename`,
    {
      newName: props.newSubjectName,
    },
  );
}
