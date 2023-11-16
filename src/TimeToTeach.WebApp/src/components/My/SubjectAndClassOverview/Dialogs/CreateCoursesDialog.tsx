import { FunctionComponent, SyntheticEvent, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Autocomplete, TextField } from '@mui/material';

import { useDialog } from '../../../../providers/DialogContext';
import { SimpleFormDialog } from '../../../Common/Dialog/SimpleFormDialog';
import { useCreateCoursesForOneSubject } from '../../../../hooks/mutation/Course/useCreateCoursesForOneSubject';
import { ClassGeneralInfo } from '../../../../types/my/class/classGeneralInfo';
import { Subject } from '../../../../types/my/subject/subject';

type AddClassesToSubjectDialogProps = {
  availableClasses: ClassGeneralInfo[];
  subject: Subject;
};

export const CreateCoursesDialog: FunctionComponent<
  AddClassesToSubjectDialogProps
> = ({ subject, availableClasses }) => {
  const { closeDialog } = useDialog();
  const { handleSubmit } = useForm();

  const [selectedClasses, setSelectedClasses] = useState<ClassGeneralInfo[]>(
    [],
  );

  const onSuccess = () => {
    closeDialog();
  };

  const { mutate: createCourses, isLoading } = useCreateCoursesForOneSubject({
    onSuccessCallback: onSuccess,
  });

  const onSubmit = handleSubmit(() => {
    createCourses({
      classIds: selectedClasses.map((x) => x.id),
      subjectId: subject.id,
    });
  });

  const onChange = (
    event: SyntheticEvent<Element, Event>,
    newValues: ClassGeneralInfo[],
  ) => {
    setSelectedClasses(newValues);
  };

  return (
    <SimpleFormDialog
      dialogTitle={`Add classes to the subject '${subject.name}'`}
      disableSubmitButton={selectedClasses.length <= 0}
      isLoading={isLoading}
      onClose={closeDialog}
      onSubmit={onSubmit}
    >
      <Autocomplete
        getOptionLabel={(x) => x.name}
        options={availableClasses}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Classes"
            placeholder="Select classes"
            variant="outlined"
          />
        )}
        value={selectedClasses}
        filterSelectedOptions
        multiple
        onChange={onChange}
      />
    </SimpleFormDialog>
  );
};
