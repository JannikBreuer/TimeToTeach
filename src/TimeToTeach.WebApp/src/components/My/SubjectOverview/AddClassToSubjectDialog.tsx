import { FunctionComponent } from 'react';
import { Controller, DefaultValues, useForm } from 'react-hook-form';
import { MenuItem, Select } from '@mui/material';

import { useDialog } from '../../../providers/DialogContext';
import { SimpleFormDialog } from '../../Common/Dialog/SimpleFormDialog';
import { useAddClassToSubject } from '../../../hooks/mutation/Subject/useAddClassToSubject';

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
  const defaultValues: DefaultValues<AddClassToSubjectFormValues> = {
    className: availableClassNames[0],
  };

  const { closeDialog } = useDialog();
  const { handleSubmit, control } = useForm<AddClassToSubjectFormValues>({
    defaultValues,
  });

  const onSuccess = () => {
    closeDialog();
  };

  const { mutate: addClassToSubject, isLoading } = useAddClassToSubject({
    onSuccessCallback: onSuccess,
  });

  const onSubmit = handleSubmit((data) => {
    console.log(data.className);

    // addClassToSubject({
    //   className: data.className,
    //   subjectName: correspondingSubjectName,
    // });
  });

  return (
    <SimpleFormDialog
      dialogTitle="Add class to subject"
      isLoading={isLoading}
      onClose={closeDialog}
      onSubmit={onSubmit}
    >
      <Controller
        control={control}
        name="className"
        render={() => (
          <Select>
            {availableClassNames.map((x) => (
              <MenuItem key={x} value={x}>
                {x}
              </MenuItem>
            ))}
          </Select>
        )}
      />
    </SimpleFormDialog>
  );
};
