import {
  Backdrop,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from '@mui/material';
import { FunctionComponent, PropsWithChildren } from 'react';

type SimpleFormDialogProps = {
  onClose: () => void;
  isLoading: boolean;
  onSubmit: () => void;
  dialogContentText?: string;
  dialogTitle: string;
  isSuccess: boolean;
};

export const SimpleFormDialog: FunctionComponent<
  PropsWithChildren<SimpleFormDialogProps>
> = ({
  onClose,
  isLoading,
  onSubmit,
  children,
  dialogContentText,
  dialogTitle,
}) => {
  return (
    <>
      <Dialog open onClose={onClose}>
        <DialogTitle>{dialogTitle}</DialogTitle>
        <Box component="form">
          <DialogContent>
            {dialogContentText && (
              <DialogContentText>{dialogContentText}</DialogContentText>
            )}
            {children}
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
