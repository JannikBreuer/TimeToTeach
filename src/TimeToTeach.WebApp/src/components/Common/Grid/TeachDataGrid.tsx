import { Box, Button, Stack } from '@mui/material';
import {
  DataGrid,
  DataGridProps,
  GridSelectionModel,
  GridToolbarColumnsButton,
  GridToolbarContainer,
  GridToolbarQuickFilter,
  GridValidRowModel,
} from '@mui/x-data-grid';
import { FunctionComponent, useState } from 'react';
import { Delete, RestartAlt } from '@mui/icons-material';

type TeachDataGridProps<T extends GridValidRowModel> = DataGridProps<T> & {
  name?: string;
  onDelete?: (selectedRows: GridSelectionModel) => void;
};

type CustomToolbarProps = {
  reset: VoidFunction;
  onDelete?: (selectedRows: GridSelectionModel) => void;
  selectedRows?: GridSelectionModel;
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
  rows,
  columns,
  onRowClick,
  columnVisibilityModel,
  onDelete,
}: TeachDataGridProps<T>) => {
  const [selectedRows, setSelectedRows] = useState<GridSelectionModel>([]);

  function handleSelectionChange(newSelection: GridSelectionModel) {
    setSelectedRows(newSelection);
  }

  return (
    <Box sx={{ display: 'flex', height: '100%' }}>
      <Box sx={{ flexGrow: 1 }}>
        <DataGrid
          columnVisibilityModel={columnVisibilityModel}
          columns={columns}
          components={{ Toolbar: CustomToolbar }}
          componentsProps={{ toolbar: { onDelete, selectedRows } }}
          getRowId={(row) => row.id}
          rows={rows}
          rowsPerPageOptions={[10, 25, 100]}
          sx={{ height: '600px', border: 0 }}
          autoHeight
          checkboxSelection
          disableSelectionOnClick
          showColumnRightBorder
          onRowClick={onRowClick}
          onSelectionModelChange={handleSelectionChange}
        />
      </Box>
    </Box>
  );
};
