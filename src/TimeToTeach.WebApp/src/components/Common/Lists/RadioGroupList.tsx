import {
  Box,
  Card,
  FormControl,
  FormControlLabel,
  InputLabel,
  List,
  ListItem,
  ListItemText,
  Radio,
  RadioGroup,
  SxProps,
} from '@mui/material';

import { EnumObject, getEnumKeys } from '../../../helpers/enumHelper';

export type ToggleListItem<T extends EnumObject> = {
  value: T[keyof T];
  name: string;
};

type ToggleListProps<T extends EnumObject> = {
  toggleListItems: ToggleListItem<T>[];
  availableOptionEnum: T;
  title: string;
  scrollable: boolean;
  maxHeight?: string;
  handleChange: (changedValue: string, name: string) => void;
};

const scrollableListStyles: SxProps = {
  position: 'relative',
  overflow: 'auto',
};

export function RadioGroupList<T extends EnumObject>({
  toggleListItems,
  availableOptionEnum,
  title,
  scrollable = false,
  maxHeight,
  handleChange,
}: ToggleListProps<T>) {
  const availableValues = getEnumKeys(availableOptionEnum);

  const onChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    name: string,
  ) => {
    const newValue = (event.target as HTMLInputElement).value;

    handleChange(newValue, name);
  };

  return (
    <Box>
      <InputLabel>{title}</InputLabel>
      <List
        sx={{
          ...(scrollable ? scrollableListStyles : {}),
          maxHeight: maxHeight ?? 'none',
        }}
      >
        <Card>
          {toggleListItems.map((x) => (
            <ListItem key={x.name}>
              <Box
                sx={{
                  width: '100%',
                  display: 'flex',
                  justifyContent: 'space-between',
                }}
              >
                <ListItemText primary={x.name} />
                <FormControl>
                  <RadioGroup
                    value={x.value}
                    row
                    onChange={(event) => onChange(event, x.name)}
                  >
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
        </Card>
      </List>
    </Box>
  );
}
