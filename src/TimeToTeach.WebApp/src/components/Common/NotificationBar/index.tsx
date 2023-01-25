import { Alert, AlertColor, Box, Snackbar } from '@mui/material';
import { FunctionComponent } from 'react';

import {
  Notification,
  NOTIFICATION_TYPE,
  useNotification,
} from '../../../providers/NotificationContext';

type NotificationBarProps = {
  notification: Notification | null;
};

function getAlertColor(notificationType: NOTIFICATION_TYPE) {
  return notificationType.toLowerCase() as AlertColor;
}

export const NotificationBar: FunctionComponent<NotificationBarProps> = ({
  notification,
}) => {
  const { clearNotification } = useNotification();

  return (
    <Snackbar
      anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      autoHideDuration={3000}
      open={!!notification}
      onClose={() => clearNotification()}
    >
      <Box>
        {notification && (
          <Alert
            severity={getAlertColor(notification.type)}
            onClick={() => clearNotification()}
          >
            {notification.message}
          </Alert>
        )}
      </Box>
    </Snackbar>
  );
};
