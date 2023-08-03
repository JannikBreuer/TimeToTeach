import { Autocomplete, Checkbox, SxProps, TextField } from '@mui/material';
import { SyntheticEvent } from 'react';

type MultiAutoCompleteProps<T> = {
  sx?: SxProps;
  fullWidth?: boolean;
  renderCheckboxOptions?: boolean;
  labelText: string;
  placeholderText: string;
  selectedItems: T[];
  items: T[];
  setSelectedItems: (selectedItems: T[]) => void;
  getLabel: (item: T) => string;
};

// Todo: Check if this variant is perfoment
export function MultiAutoComplete<T>({
  renderCheckboxOptions = false,
  labelText,
  placeholderText,
  items,
  selectedItems,
  setSelectedItems,
  fullWidth = true,
  sx,
  getLabel,
}: MultiAutoCompleteProps<T>) {
  const onChange = (event: SyntheticEvent<Element, Event>, newValues: T[]) => {
    setSelectedItems(newValues);
  };

  return (
    <Autocomplete
      fullWidth={fullWidth}
      getOptionLabel={getLabel}
      options={items}
      renderInput={(params) => (
        <TextField
          {...params}
          label={labelText}
          placeholder={placeholderText}
          variant="outlined"
        />
      )}
      renderOption={
        renderCheckboxOptions
          ? (props, option, { selected }) => (
              <li {...props}>
                <Checkbox checked={selected} style={{ marginRight: 8 }} />
                {getLabel(option)}
              </li>
            )
          : undefined
      }
      sx={sx}
      value={selectedItems}
      filterSelectedOptions
      multiple
      onChange={onChange}
    />
  );
}
