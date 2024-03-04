import { FunctionComponent } from 'react';
import { useForm } from 'react-hook-form';

import { useDeleteClass } from '../../../../hooks/mutation/Class/useDeleteClass';
import { useDialog } from '../../../../providers/DialogContext';
import { SimpleFormDialog } from '../../../Common/Dialog/SimpleFormDialog';

type DeleteClassModalProps = {
  className: string;
};

export const DeleteClassDialog: FunctionComponent<DeleteClassModalProps> = ({
  className,
}) => {
  const { closeDialog } = useDialog();
  const { handleSubmit } = useForm();

  const onSuccess = () => {
    closeDialog();
  };

  const { mutate: deleteClass, isPending } = useDeleteClass({
    onSuccessCallback: onSuccess,
  });

  const onSubmit = handleSubmit(() => {
    deleteClass({ name: className });
  });

  return (
    <SimpleFormDialog
      dialogContentText={`Are you sure you want to delete the class '${className}'?`}
      dialogTitle="Delete class"
      isLoading={isPending}
      onClose={closeDialog}
      onSubmit={onSubmit}
    />
  );
};
