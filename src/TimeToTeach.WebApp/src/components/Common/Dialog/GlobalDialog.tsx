import { Box } from '@mui/material';
import { createElement } from 'react';

import { useDialog } from '../../../providers/DialogContext';

export const GlobalDialog = () => {
  const { dialog } = useDialog();

  return (
    <Box>
      {dialog && createElement(dialog.dialogComponent, dialog.params, null)}
    </Box>
  );
};
