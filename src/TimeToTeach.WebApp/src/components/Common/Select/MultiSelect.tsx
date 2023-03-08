import {
  InputLabel,
  Select,
  FormControl,
  OutlinedInput,
  MenuItem,
  ListItemText,
  Checkbox,
  SelectChangeEvent,
} from '@mui/material';
import { FunctionComponent } from 'react';

export type MultiSelectOption = {
  label: string;
  value: string;
};

type MultiSelectProps = {
  width?: number;
  labelText: string;
  selectedItems: string[];
  items: MultiSelectOption[];
  setSelectedItems: (selectedItems: string[]) => void;
};

// Todo: Check if this variant is perfoment
export const MultiSelect: FunctionComponent<MultiSelectProps> = ({
  width = 300,
  labelText,
  items,
  selectedItems,
  setSelectedItems,
}) => {
  const handleDropDownChange = (
    event: SelectChangeEvent<typeof selectedItems>,
  ) => {
    const {
      target: { value },
    } = event;

    if (typeof value === 'string') {
      return;
    }

    setSelectedItems(
      // On autofill we get a stringified value.
      value,
    );
  };

  return (
    <FormControl sx={{ m: 0, width }}>
      <InputLabel>{labelText}</InputLabel>
      <Select
        input={<OutlinedInput label={labelText} />}
        renderValue={(selected) => selected.join(', ')}
        value={selectedItems}
        multiple
        onChange={handleDropDownChange}
      >
        {items.map((item) => (
          <MenuItem key={item.value} value={item.value}>
            <Checkbox checked={selectedItems.indexOf(item.value) > -1} />
            <ListItemText primary={item.label} />
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};
