import {
  Box,
  FormControl,
  FormControlLabel,
  List,
  ListItem,
  ListItemText,
  Radio,
  RadioGroup,
  Stack,
  Switch,
  Typography,
} from '@mui/material';

import { EnumObject, getEnumKeys } from '../../../helpers/enumHelper';

export type ToggleListItem<T extends EnumObject> = {
  value: T;
  name: string;
};

type ToggleListProps<T extends EnumObject> = {
  toggleListItems: ToggleListItem<T>[];
  availableOptionEnum: T;
};

// Todo: Try to write a generic compont which is capable of displaying a list of string with a related boolean value
export function RadioGroupList<T extends EnumObject>({
  toggleListItems,
  availableOptionEnum,
}: ToggleListProps<T>) {
  const availableValues = getEnumKeys(availableOptionEnum);

  return (
    // Todo: Add titles for switch and names
    <Box>
      <List>
        {toggleListItems.map((x) => (
          <ListItem key={x.name}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <ListItemText primary={x.name} />
              <FormControl>
                <RadioGroup>
                  {availableValues.map((x) => (
                    <FormControlLabel
                      key={x}
                      control={<Radio />}
                      label={availableOptionEnum[x]}
                      value={x}
                    />
                  ))}
                </RadioGroup>
              </FormControl>
            </Box>
          </ListItem>
        ))}
      </List>
    </Box>
  );
}
