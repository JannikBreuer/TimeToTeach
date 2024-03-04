import { FunctionComponent } from 'react';
import { useForm } from 'react-hook-form';

import { useDeleteSubject } from '../../../../hooks/mutation/Subject/useDeleteSubject';
import { useDialog } from '../../../../providers/DialogContext';
import { SimpleFormDialog } from '../../../Common/Dialog/SimpleFormDialog';

type DeleteSubjectModalProps = {
  subjectName: string;
};

export const DeleteSubjectDialog: FunctionComponent<
  DeleteSubjectModalProps
> = ({ subjectName }) => {
  const { closeDialog } = useDialog();
  const { handleSubmit } = useForm();

  const onSuccess = () => {
    closeDialog();
  };

  const { mutate: deleteSubject, isPending } = useDeleteSubject({
    onSuccessCallback: onSuccess,
  });

  const onSubmit = handleSubmit(() => {
    deleteSubject({ subjectName });
  });

  return (
    <SimpleFormDialog
      dialogContentText={`Are you sure you want to delete the subject '${subjectName}'?`}
      dialogTitle="Delete subject"
      isLoading={isPending}
      onClose={closeDialog}
      onSubmit={onSubmit}
    />
  );
};
