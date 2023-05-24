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

export type SimpleFormDialogProps = {
  onClose: () => void;
  isLoading: boolean;
  onSubmit: () => void;
  dialogContentText?: string;
  dialogTitle: string;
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
      <Dialog fullWidth open onClose={onClose}>
        <DialogTitle sx={{ textAlign: 'center' }}>{dialogTitle}</DialogTitle>
        <Box component="form">
          <Box>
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
              <Button
                disabled={isLoading}
                type="submit"
                variant="contained"
                onClick={onSubmit}
              >
                Submit
              </Button>
            </DialogActions>
          </Box>
        </Box>
        <Backdrop open={isLoading}>
          <CircularProgress />
        </Backdrop>
      </Dialog>
    </>
  );
};
