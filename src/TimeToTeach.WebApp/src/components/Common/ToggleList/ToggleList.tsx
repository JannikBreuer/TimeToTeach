import {
  Box,
  List,
  ListItem,
  ListItemText,
  Stack,
  Switch,
  Typography,
} from '@mui/material';
import { FunctionComponent } from 'react';

export type ToggleListItem = {
  isToggeled: boolean;
  name: string;
};

type ToggleListProps = {
  toggleListItems: ToggleListItem[];
  falseLabelText: string;
  trueLabelText: string;
};

// Todo: Try to write a generic compont which is capable of displaying a list of string with a related boolean value
export const ToggleList: FunctionComponent<ToggleListProps> = ({
  toggleListItems,
  falseLabelText,
  trueLabelText,
}) => {
  return (
    // Todo: Add titles for switch and names
    <Box>
      <List>
        {toggleListItems.map((x) => (
          <ListItem key={x.name}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <ListItemText primary={x.name} />
              <Stack alignItems="center" direction="row" spacing={1}>
                <Switch
                  checked={x.isToggeled}
                  onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                    console.log('Test');
                  }}
                />
              </Stack>
            </Box>
          </ListItem>
        ))}
      </List>
    </Box>
  );
};
