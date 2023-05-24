import { FunctionComponent } from 'react';
import { useForm } from 'react-hook-form';

import { useRemoveClassFromSubject } from '../../../../hooks/mutation/Subject/useRemoveClassFromSubject';
import { useDialog } from '../../../../providers/DialogContext';
import { SimpleFormDialog } from '../../../Common/Dialog/SimpleFormDialog';

type RemoeClassFromSubjectDialogProps = {
  className: string;
  correspondingSubjectName: string;
};

export const RemoveClassFromSubjectDialog: FunctionComponent<
  RemoeClassFromSubjectDialogProps
> = ({ className, correspondingSubjectName }) => {
  const { closeDialog } = useDialog();
  const { handleSubmit } = useForm();

  const onSuccess = () => {
    closeDialog();
  };

  const { mutate: removeClass, isLoading } = useRemoveClassFromSubject({
    onSuccessCallback: onSuccess,
  });

  const onSubmit = handleSubmit(() => {
    removeClass({ className, subjectname: correspondingSubjectName });
  });

  return (
    <SimpleFormDialog
      dialogContentText={`Are you sure you want to remove the class '${className}' from the subject '${correspondingSubjectName}'?`}
      dialogTitle="Remove class from subjet"
      isLoading={isLoading}
      onClose={closeDialog}
      onSubmit={onSubmit}
    />
  );
};
