import { Stack, Typography, IconButton } from '@mui/material';
import { FunctionComponent } from 'react';
import DeleteIcon from '@mui/icons-material/Delete';

type EditableHomeworkFileItemProps = {
  handleDelete: VoidFunction;
  fileName: string;
};

export const EditableHomeworkFileItem: FunctionComponent<
  EditableHomeworkFileItemProps
> = ({ fileName, handleDelete }) => {
  return (
    <Stack alignItems="center" direction="row" spacing={3}>
      <Typography>{fileName}</Typography>
      <IconButton color="error" onClick={handleDelete}>
        <DeleteIcon />
      </IconButton>
    </Stack>
  );
};
