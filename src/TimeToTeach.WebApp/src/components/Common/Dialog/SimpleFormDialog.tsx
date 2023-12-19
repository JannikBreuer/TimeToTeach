import {
  Backdrop,
  Box,
  Breakpoint,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogProps,
  DialogTitle,
  SxProps,
} from '@mui/material';
import { FunctionComponent, PropsWithChildren } from 'react';

import { BackdropLoadingSpinner } from '../Loading/BackdropLoadingSpinner';

export type SimpleFormDialogProps = {
  onClose: () => void;
  isLoading: boolean;
  onSubmit: () => void;
  dialogContentText?: string;
  dialogTitle: string;
  disableSubmitButton?: boolean;
  maxWidth?: Breakpoint;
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
  disableSubmitButton,
  maxWidth,
}) => {
  return (
    <>
      <Dialog maxWidth={maxWidth} fullWidth open onClose={onClose}>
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
                disabled={disableSubmitButton || isLoading}
                type="submit"
                variant="contained"
                onClick={onSubmit}
              >
                Submit
              </Button>
            </DialogActions>
          </Box>
        </Box>
        <BackdropLoadingSpinner isLoading={isLoading} />
      </Dialog>
    </>
  );
};
