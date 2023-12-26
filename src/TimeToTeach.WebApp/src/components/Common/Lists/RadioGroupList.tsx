import {
  Box,
  FormControl,
  FormControlLabel,
  List,
  ListItem,
  ListItemText,
  Radio,
  RadioGroup,
  SxProps,
} from '@mui/material';

import { EnumObject, getEnumValues } from '../../../helpers/enumHelper';

export type ToggleListItem<T extends EnumObject> = {
  value: T[keyof T];
  displayText: string;
  id: string;
};

type ToggleListProps<T extends EnumObject> = {
  toggleListItems: ToggleListItem<T>[];
  availableOptionEnum: T;
  scrollable: boolean;
  maxHeight?: string;
  handleChange: (changedValue: string, id: string) => void;
};

const scrollableListStyles: SxProps = {
  position: 'relative',
  overflow: 'auto',
};

export function RadioGroupList<T extends EnumObject>({
  toggleListItems,
  availableOptionEnum,
  scrollable = false,
  maxHeight,
  handleChange,
}: ToggleListProps<T>) {
  const availableValues = getEnumValues(availableOptionEnum);

  const onChange = (event: React.ChangeEvent<HTMLInputElement>, id: string) => {
    const newValue = (event.target as HTMLInputElement).value;

    handleChange(newValue, id);
  };

  return (
    <List
      sx={{
        ...(scrollable ? scrollableListStyles : {}),
        maxHeight: maxHeight ?? 'none',
      }}
    >
      <Box>
        {toggleListItems.map((x) => (
          <ListItem key={x.id}>
            <Box
              sx={{
                width: '100%',
                display: 'flex',
                justifyContent: 'space-between',
              }}
            >
              <ListItemText primary={x.displayText} />
              <FormControl>
                <RadioGroup
                  value={x.value}
                  row
                  onChange={(event) => onChange(event, x.id)}
                >
                  {availableValues.map((x) => (
                    <FormControlLabel
                      key={x}
                      control={<Radio />}
                      label={availableOptionEnum[x]}
                      value={availableOptionEnum[x]}
                    />
                  ))}
                </RadioGroup>
              </FormControl>
            </Box>
          </ListItem>
        ))}
      </Box>
    </List>
  );
}
