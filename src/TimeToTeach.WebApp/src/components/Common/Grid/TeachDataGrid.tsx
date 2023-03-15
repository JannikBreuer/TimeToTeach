import { Box, Button, Stack } from '@mui/material';
import {
  DataGrid,
  DataGridProps,
  GridToolbarColumnsButton,
  GridToolbarContainer,
  GridToolbarQuickFilter,
  GridValidRowModel,
} from '@mui/x-data-grid';
import { FunctionComponent } from 'react';
import { RestartAlt } from '@mui/icons-material';

type TeachDataGridProps<T extends GridValidRowModel> = DataGridProps<T> & {
  name?: string;
};

type CustomToolbarProps = {
  reset: VoidFunction;
};

const CustomToolbar: FunctionComponent<CustomToolbarProps> = ({ reset }) => {
  return (
    <GridToolbarContainer>
      <Stack
        alignItems="center"
        direction="row"
        justifyContent="space-between"
        width="100%"
      >
        <Box className="Tester">
          <Button startIcon={<RestartAlt />} onClick={reset}>
            Reset
          </Button>
          <GridToolbarColumnsButton />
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
}: TeachDataGridProps<T>) => {
  return (
    <Box sx={{ display: 'flex', height: '100%' }}>
      <Box sx={{ flexGrow: 1 }}>
        <DataGrid
          columnVisibilityModel={columnVisibilityModel}
          columns={columns}
          components={{ Toolbar: CustomToolbar }}
          getRowId={(row) => row.id}
          rows={rows}
          rowsPerPageOptions={[10, 25, 100]}
          sx={{ height: '600px', border: 0 }}
          autoHeight
          showColumnRightBorder
          onRowClick={onRowClick}
        />
      </Box>
    </Box>
  );
};
