import { FunctionComponent, useState } from 'react';
import { useForm } from 'react-hook-form';

import { useDialog } from '../../../providers/DialogContext';
import { SimpleFormDialog } from '../../Common/Dialog/SimpleFormDialog';
import { useAddClassesToSubject } from '../../../hooks/mutation/Subject/useAddClassToSubject';
import {
  MultiAutoComplete,
  MultiAutoCompleteOption,
} from '../../Common/Autocomplete/MultiAutoComplete';

type AddClassToSubjectDialogProps = {
  availableClassNames: string[];
  correspondingSubjectName: string;
};

type AddClassToSubjectFormValues = {
  className: string;
};

export const AddClassToSubjectDialog: FunctionComponent<
  AddClassToSubjectDialogProps
> = ({ correspondingSubjectName, availableClassNames }) => {
  const { closeDialog } = useDialog();
  const { handleSubmit } = useForm<AddClassToSubjectFormValues>();

  const [selectedClasses, setSelectedClasses] = useState<
    MultiAutoCompleteOption[]
  >([]);

  const existingClassOptions = availableClassNames.map((s) => {
    return { label: s, value: s };
  });

  const onSuccess = () => {
    closeDialog();
  };

  const { mutate: addClassToSubject, isLoading } = useAddClassesToSubject({
    onSuccessCallback: onSuccess,
  });

  const onSubmit = handleSubmit(() => {
    addClassToSubject({
      classNames: selectedClasses.map((x) => x.value),
      subjectName: correspondingSubjectName,
    });
  });

  return (
    <SimpleFormDialog
      dialogTitle="Add class to subject"
      isLoading={isLoading}
      onClose={closeDialog}
      onSubmit={onSubmit}
    >
      <MultiAutoComplete
        items={existingClassOptions}
        labelText="Classes"
        placeholderText="Select classes"
        selectedItems={selectedClasses}
        setSelectedItems={setSelectedClasses}
      />
    </SimpleFormDialog>
  );
};
