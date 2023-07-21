import { Autocomplete, Checkbox, SxProps, TextField } from '@mui/material';
import { FunctionComponent, SyntheticEvent } from 'react';

export type MultiAutoCompleteOption = {
  label: string;
  value: string;
};

type MultiAutoCompleteProps = {
  sx?: SxProps;
  fullWidth?: boolean;
  renderCheckboxOptions?: boolean;
  labelText: string;
  placeholderText: string;
  selectedItems: MultiAutoCompleteOption[];
  items: MultiAutoCompleteOption[];
  setSelectedItems: (selectedItems: MultiAutoCompleteOption[]) => void;
};

// Todo: Check if this variant is perfoment
export const MultiAutoComplete: FunctionComponent<MultiAutoCompleteProps> = ({
  renderCheckboxOptions = false,
  labelText,
  placeholderText,
  items,
  selectedItems,
  setSelectedItems,
  fullWidth = true,
  sx,
}) => {
  const onChange = (
    event: SyntheticEvent<Element, Event>,
    newValues: MultiAutoCompleteOption[],
  ) => {
    setSelectedItems(newValues);
  };

  return (
    <Autocomplete
      fullWidth={fullWidth}
      getOptionLabel={(option) => option.label}
      isOptionEqualToValue={(option, value) => option.value == value.value}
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
                {option.label}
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
};
