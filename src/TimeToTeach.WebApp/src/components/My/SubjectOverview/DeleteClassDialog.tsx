import { FunctionComponent, useCallback, useState } from 'react';
import { useForm } from 'react-hook-form';

import { SimpleFormDialog } from '../../Common/Dialog/SimpleFormDialog';

type DeleteClassModalProps = {
  className: string;
  correspondingSubjectName: string;
};

export const DeleteClassDialog: FunctionComponent<DeleteClassModalProps> = ({
  className,
  correspondingSubjectName,
}) => {
  const { handleSubmit } = useForm();

  const [isOpen, setIsOpen] = useState(false);

  const onCloseDialog = useCallback(() => {
    setIsOpen(false);
  }, []);

  const onSubmit = handleSubmit(() => {
    // Todo: Add logic for deleting the class
  });

  return (
    <SimpleFormDialog
      dialogContentText={`Are you sure  you want to delete the class '${className}' from the subject '${correspondingSubjectName}'?`}
      dialogTitle="Delete class"
      isLoading={false}
      isSuccess={false}
      onClose={onCloseDialog}
      onSubmit={onSubmit}
    />
  );
};
