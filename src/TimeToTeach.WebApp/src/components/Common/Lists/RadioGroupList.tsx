import {
  Box,
  FormControl,
  FormControlLabel,
  InputLabel,
  List,
  ListItem,
  ListItemText,
  MenuItem,
  Radio,
  RadioGroup,
  Select,
  Stack,
  SxProps,
  TextField,
  Typography,
} from '@mui/material';
import { useState } from 'react';

import { EnumObject, getEnumValues } from '../../../helpers/enumHelper';

export type ToggleListItem<T extends EnumObject> = {
  value: T[keyof T];
  displayText: string;
  id: string;
};

type ToggleListProps<T extends EnumObject> = {
  displayTextLabel: string;
  valueLabel: string;
  toggleListItems: ToggleListItem<T>[];
  filterTextLabel: string;
  availableOptionEnum: T;
  scrollable: boolean;
  maxHeight?: string;
  handleChange: (changedValue: string, id: string) => void;
  getEnumDisplayLabel: (enumValue: number) => string;
};

const scrollableListStyles: SxProps = {
  position: 'relative',
  overflow: 'auto',
};

export function RadioGroupList<T extends EnumObject>({
  toggleListItems,
  availableOptionEnum,
  displayTextLabel,
  valueLabel,
  filterTextLabel,
  scrollable = false,
  maxHeight,
  handleChange,
  getEnumDisplayLabel,
}: ToggleListProps<T>) {
  const availableValues = getEnumValues(availableOptionEnum);

  const [filterText, setFilterText] = useState<string>('');

  const [selectedEnumValueFilter, setSelectedEnumValueFilter] =
    useState<string>('all');

  const filteredItems = toggleListItems.filter(
    (item) =>
      (selectedEnumValueFilter === 'all' ||
        item.value === selectedEnumValueFilter) &&
      item.displayText.toLocaleLowerCase().includes(filterText.toLowerCase()),
  );

  const onChange = (event: React.ChangeEvent<HTMLInputElement>, id: string) => {
    const newValue = (event.target as HTMLInputElement).value;

    handleChange(newValue, id);
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', mb: 1, justifyContent: 'flex-end' }}>
        <Stack direction="row" spacing={1}>
          <TextField
            label={filterTextLabel}
            onChange={(e) => setFilterText(e.target.value)}
          />
          <FormControl variant="outlined">
            <InputLabel id="select-filter-label">Filter</InputLabel>
            <Select
              label="Filter"
              labelId="select-filter-label"
              value={selectedEnumValueFilter}
              onChange={(e) =>
                setSelectedEnumValueFilter(e.target.value as string)
              }
            >
              <MenuItem value="all">All</MenuItem>
              {availableValues.map((x) => (
                <MenuItem key={x} value={availableOptionEnum[x]}>
                  {getEnumDisplayLabel(x)}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Stack>
      </Box>
      <Box
        sx={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <Typography variant="subtitle2">{displayTextLabel}</Typography>
        <Typography variant="subtitle2">{valueLabel}</Typography>
      </Box>
      <List
        sx={{
          ...(scrollable ? scrollableListStyles : {}),
          maxHeight: maxHeight ?? 'none',
        }}
      >
        <Box>
          {filteredItems.map((x) => (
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
                        label={getEnumDisplayLabel(x)}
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
    </Box>
  );
}
