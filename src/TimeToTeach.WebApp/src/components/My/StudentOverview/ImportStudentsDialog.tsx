import { FunctionComponent, useCallback, useEffect, useState } from 'react';
import { Backdrop, Container, Skeleton, Stack } from '@mui/material';
import Tesseract from 'tesseract.js';

import { ClassGeneralInfo } from '../../../types/my/class/classGeneralInfo';
import { StudentWithClassNames } from '../../../types/my/student/studentWithClassNames';
import { SimpleFormDialog } from '../../Common/Dialog/SimpleFormDialog';
import { useDialog } from '../../../providers/DialogContext';
import { MultiAutoComplete } from '../../Common/Autocomplete/MultiAutoComplete';
import { StyledDropzone } from '../../Common/Input/StyledDropzone';
import {
  NOTIFICATION_TYPE,
  useNotification,
} from '../../../providers/NotificationContext';
import { CreateOrUpdateStudent } from '../../../types/my/student/createOrUpdateStudent';
import { useImportStudents } from '../../../hooks/mutation/Student/useImportStudents';

import { StudentImportList } from './StudentImportList';

type ImportStudentsDialogProps = {
  existingClasses: ClassGeneralInfo[];
  existingStudents: StudentWithClassNames[];
};

export const ImportStudentsDialog: FunctionComponent<
  ImportStudentsDialogProps
> = ({ existingClasses, existingStudents }) => {
  const { closeDialog } = useDialog();

  const [isProcessingImage, setIsProcessingImage] = useState<boolean>(false);

  const { createNotification } = useNotification();

  const [uploadedFile, setUploadedFile] = useState<File>();
  const [newStudents, setNewStudents] = useState<CreateOrUpdateStudent[]>();

  const [selectedClasses, setSelectedClasses] = useState<ClassGeneralInfo[]>(
    [],
  );

  const handleSuccessfullImport = () => {
    createNotification(
      'Erfoglreich die Studenten importiert',
      NOTIFICATION_TYPE.SUCCESS,
    );
    closeDialog();
  };

  const { mutate: importStudents, isPending: isImportingStudents } =
    useImportStudents({ onSuccessCallback: handleSuccessfullImport });

  const submitButtonEnabled =
    newStudents &&
    selectedClasses?.length > 0 &&
    newStudents.every((x) => x.firstName.length > 0 && x.lastName.length > 0);

  const updateStudent = useCallback(
    (updatedStudent: CreateOrUpdateStudent) => {
      setNewStudents([
        ...newStudents!.filter((x) => x.id != updatedStudent.id),
        updatedStudent,
      ]);
    },
    [newStudents],
  );

  const getUniqueStudents = useCallback((students: CreateOrUpdateStudent[]) => {
    return students.filter(
      (student, index, self) =>
        index ===
        self.findIndex(
          (s) =>
            s.firstName === student.firstName &&
            s.lastName === student.lastName,
        ),
    );
  }, []);

  const handleSubmit = () => {
    if (newStudents) {
      const uniqueStudents = getUniqueStudents(newStudents);

      // Todo: Handle Loading
      importStudents({
        students: uniqueStudents,
        classNames: selectedClasses.map((x) => x.name),
      });
    }
  };

  const extractStudents = useCallback(
    async (file: File) => {
      const nameRegex =
        /(?<lastName>\b[A-Z][a-z]+)\,(?<firstName>[A-Z][a-z]+\b)/g;

      setIsProcessingImage(true);

      await Tesseract.recognize(file, 'deu')
        .then(({ data: { text } }) => {
          const matches = text.matchAll(nameRegex); // returns an iterable of match objects

          const newStudents = Array.from(matches).map((match, index) => {
            return {
              firstName: match.groups!.firstName,
              lastName: match.groups!.lastName,
              relatedClassNames: [],
              id: index.toString(), // temporary ID
            };
          });

          // remove duplicates
          const uniqueStudents = getUniqueStudents(newStudents);

          if (uniqueStudents.length === 0) {
            createNotification(
              'Keine Studenten auf dem Bild gefunden!',
              NOTIFICATION_TYPE.ERROR,
            );
          }

          setNewStudents(uniqueStudents);
        })
        .catch((error) => {
          createNotification(
            'Etwas ist fehlgeschlagen beim importieren',
            NOTIFICATION_TYPE.ERROR,
          );

          return null;
        })
        .finally(() => {
          setIsProcessingImage(false);
        });
    },
    [createNotification, getUniqueStudents],
  );

  useEffect(() => {
    if (uploadedFile) {
      extractStudents(uploadedFile);
    }
  }, [extractStudents, uploadedFile]);

  const handleFileDrop = useCallback((acceptedFiles: File[]) => {
    setUploadedFile(acceptedFiles[0]);
  }, []);

  return (
    <SimpleFormDialog
      dialogTitle="Import Students"
      disableSubmitButton={!submitButtonEnabled}
      isLoading={false}
      onClose={closeDialog}
      onSubmit={handleSubmit}
    >
      <Container>
        <Stack spacing={2}>
          <MultiAutoComplete
            getLabel={(item) => item.name}
            items={existingClasses}
            labelText="Classes"
            placeholderText="Select classes"
            selectedItems={selectedClasses}
            setSelectedItems={setSelectedClasses}
          />
          {isProcessingImage ? (
            <Skeleton />
          ) : newStudents ? (
            // show a list of students which would get imported
            <StudentImportList
              existingStudents={existingStudents}
              newStudents={newStudents}
              updateNewStudent={updateStudent}
            />
          ) : (
            <StyledDropzone
              acceptedFiles={{ 'image/*': ['.jpeg', '.jpg', '.png', '.gif'] }}
              onDrop={handleFileDrop}
            />
          )}
        </Stack>
      </Container>
      <Backdrop open={isImportingStudents} />
    </SimpleFormDialog>
  );
};
