import { FunctionComponent, useState } from 'react';
import { useForm } from 'react-hook-form';

import { useDialog } from '../../../../providers/DialogContext';
import { SimpleFormDialog } from '../../../Common/Dialog/SimpleFormDialog';
import { useAddClassesToSubject } from '../../../../hooks/mutation/Subject/useAddClassToSubject';
import {
  MultiAutoComplete,
  MultiAutoCompleteOption,
} from '../../../Common/Autocomplete/MultiAutoComplete';

type AddClassesToSubjectDialogProps = {
  availableClassNames: string[];
  correspondingSubjectName: string;
};

type AddClassesToSubjectFormValues = {
  className: string;
};

export const AddClassesToSubjectDialog: FunctionComponent<
  AddClassesToSubjectDialogProps
> = ({ correspondingSubjectName, availableClassNames }) => {
  const { closeDialog } = useDialog();
  const { handleSubmit } = useForm<AddClassesToSubjectFormValues>();

  const [selectedClasses, setSelectedClasses] = useState<
    MultiAutoCompleteOption[]
  >([]);

  const existingClassOptions = availableClassNames.map((s) => {
    return { label: s, value: s };
  });

  const onSuccess = () => {
    closeDialog();
  };

  const { mutate: addClassesToSubject, isLoading } = useAddClassesToSubject({
    onSuccessCallback: onSuccess,
  });

  const onSubmit = handleSubmit(() => {
    addClassesToSubject({
      classNames: selectedClasses.map((x) => x.value),
      subjectName: correspondingSubjectName,
    });
  });

  return (
    <SimpleFormDialog
      dialogTitle="Add class to subject"
      disableSubmitButton={selectedClasses.length <= 0}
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
