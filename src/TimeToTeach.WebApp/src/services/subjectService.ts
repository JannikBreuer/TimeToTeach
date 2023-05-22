import { AddClassToSubjectProps } from '../hooks/mutation/Subject/useAddClassToSubject';
import { RemoveClassFromSubjectProps } from '../hooks/mutation/Subject/useRemoveClassFromSubject';
import { RenameSubjectProps } from '../hooks/mutation/Subject/useRenameSubject';
import { httpClient } from '../httpClient';
import { ClassDetail } from '../types/my/class';
import { Subject } from '../types/my/subject';
import { SubjectWithClasses } from '../types/my/subjectWithClasses';

const subjectBaseUrl = '/subjects';

export function getSubjects() {
  return httpClient.get<Subject[]>(subjectBaseUrl);
}

export function getSubject(name: string) {
  return httpClient.get<Subject>(`${subjectBaseUrl}/${name}`);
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

export function getClassesFromSubject(subjectName: string) {
  return httpClient.get<ClassDetail[]>(
    `${subjectBaseUrl}/${subjectName}/classes`,
  );
}

export function removeClassFromSubject(request: RemoveClassFromSubjectProps) {
  return httpClient.delete(
    `${subjectBaseUrl}/${request.subjectname}/classes/${request.className}`,
  );
}

export function addClassToSubject(request: AddClassToSubjectProps) {
  return httpClient.put<SubjectWithClasses>(
    `${subjectBaseUrl}/${request.subjectName}/classes/`,
    {
      classNames: request.classNames,
    },
  );
}
