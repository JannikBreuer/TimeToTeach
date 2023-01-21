import { FunctionComponent } from 'react';
import { useForm } from 'react-hook-form';

import { useDeleteClass } from '../../../hooks/mutation/useDeleteClass';
import { useDialog } from '../../../providers/DialogContext';
import { SimpleFormDialog } from '../../Common/Dialog/SimpleFormDialog';

type DeleteClassModalProps = {
  className: string;
  correspondingSubjectName: string;
};

export const DeleteClassDialog: FunctionComponent<DeleteClassModalProps> = ({
  className,
  correspondingSubjectName,
}) => {
  const { closeDialog } = useDialog();
  const { handleSubmit } = useForm();

  const onSuccess = () => {
    closeDialog();
  };

  const { mutate: deleteClass, isLoading } = useDeleteClass({
    onSuccessCallback: onSuccess,
  });

  const onSubmit = handleSubmit(() => {
    deleteClass({ name: className, subjectName: correspondingSubjectName });
  });

  return (
    <SimpleFormDialog
      dialogContentText={`Are you sure  you want to delete the class '${className}' from the subject '${correspondingSubjectName}'?`}
      dialogTitle="Delete class"
      isLoading={isLoading}
      onClose={closeDialog}
      onSubmit={onSubmit}
    />
  );
};
