import { Box, Typography, Modal } from '@mui/material';
import { useState } from 'react';

export const AddClassModal = () => {
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <Modal open={open} onClose={handleClose}>
      <Box>
        <Typography component="h2" variant="h6">
          Add new Class
        </Typography>
      </Box>
    </Modal>
  );
};
