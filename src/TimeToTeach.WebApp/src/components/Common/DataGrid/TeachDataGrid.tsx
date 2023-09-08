import { Box, Button, Stack } from '@mui/material';
import {
  DataGrid,
  DataGridProps,
  GridRowSelectionModel,
  GridToolbarColumnsButton,
  GridToolbarContainer,
  GridToolbarQuickFilter,
  GridValidRowModel,
} from '@mui/x-data-grid';
import { FunctionComponent, useState } from 'react';
import { Delete, RestartAlt } from '@mui/icons-material';

type TeachDataGridProps<T extends GridValidRowModel> = DataGridProps<T> & {
  name?: string;
  onDelete?: (selectedRows: GridRowSelectionModel) => void;
};

type CustomToolbarProps = {
  reset: VoidFunction;
  onDelete?: (selectedRows: GridRowSelectionModel) => void;
  selectedRows?: GridRowSelectionModel;
};

const CustomToolbar: FunctionComponent<CustomToolbarProps> = ({
  reset,
  onDelete,
  selectedRows,
}) => {
  function handleDeleteClick() {
    if (onDelete) {
      onDelete(selectedRows ?? []);
    }
  }

  return (
    <GridToolbarContainer>
      <Stack
        alignItems="center"
        direction="row"
        justifyContent="space-between"
        width="100%"
      >
        <Box className="Tester">
          <GridToolbarColumnsButton />
          <Button startIcon={<RestartAlt />} onClick={reset}>
            Reset
          </Button>
          {onDelete && (
            <Button
              disabled={selectedRows?.length == 0}
              startIcon={<Delete />}
              onClick={handleDeleteClick}
            >
              Delete
            </Button>
          )}
        </Box>
        <GridToolbarQuickFilter />
      </Stack>
    </GridToolbarContainer>
  );
};

export const TeachDataGrid = <T extends GridValidRowModel>({
  onDelete,
  ...gridProps
}: TeachDataGridProps<T>) => {
  const [selectedRows, setSelectedRows] = useState<GridRowSelectionModel>([]);

  function handleSelectionChange(newSelection: GridRowSelectionModel) {
    setSelectedRows(newSelection);
  }

  return (
    <Box
      className="data-grid-container"
      sx={{ display: 'flex', height: '100%' }}
    >
      <Box sx={{ flexGrow: 1 }}>
        <DataGrid
          getRowId={(row) => row.id}
          pageSizeOptions={[10, 25, 100]}
          slotProps={{
            toolbar: { onDelete, selectedRows },
          }}
          slots={{ toolbar: CustomToolbar }}
          sx={{ height: '600px', border: 0 }}
          autoHeight
          checkboxSelection
          disableRowSelectionOnClick
          showColumnVerticalBorder
          onRowSelectionModelChange={handleSelectionChange}
          {...gridProps}
        />
      </Box>
    </Box>
  );
};
