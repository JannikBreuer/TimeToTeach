import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Box,
  Backdrop,
  CircularProgress,
} from '@mui/material';
import Alert from '@mui/material/Alert';
import TextField from '@mui/material/TextField';
import { FunctionComponent } from 'react';
import { useForm } from 'react-hook-form';

import {
  CreateClassRequest,
  useCreateClass,
} from '../../../hooks/mutation/useCreateClass';

type AddClassModalProps = {
  onClose: () => void;
  isOpen: boolean;
};

const dialogContentText =
  'Please enter a class name that currently does not exists under the selected subject.';

export const AddClassDialog: FunctionComponent<AddClassModalProps> = ({
  onClose,
  isOpen,

}) => {
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<CreateClassRequest>();

  const { mutate: createClass, isLoading } = useCreateClass();

  const onSubmit = handleSubmit((data: CreateClassRequest) => {
    createClass(data);
    onClose();
  });

  return (
    <>
      <Dialog open={isOpen} onClose={onClose}>
        <DialogTitle>Add a new class</DialogTitle>
        <Box component="form">
          <DialogContent>
            <DialogContentText>{dialogContentText}</DialogContentText>
            <TextField
              {...register('name', {
                required: 'Please enter a class name.',
              })}
              label="Class name"
              margin="dense"
              variant="standard"
              autoFocus
              fullWidth
            />
            {errors.name && <Alert severity="error">{errors.name.message}</Alert>}
          </DialogContent>
          <DialogActions>
            <Button variant="contained" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="contained" onClick={onSubmit}>
              Submit
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
      <Backdrop open={isLoading}>
        <CircularProgress />
      </Backdrop>
    </>
  );
};
