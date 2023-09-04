import { GridColumnMenuProps, GridColumnMenu } from '@mui/x-data-grid';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import EditIcon from '@mui/icons-material/Edit';

import { CustomHeaderColumnMenuItem } from '../../Common/DataGrid/CustomHeaderColumnMenuItem';

export function GradeGridColumnHeader(props: GridColumnMenuProps) {
  const { colDef } = props;

  if (colDef.field != 'name' && colDef.field != 'avgGrade') {
    return (
      <GridColumnMenu
        {...props}
        slotProps={{
          deleteMenuItem: {
            displayOrder: 1,
            displayText: 'Delete',
            clickHandler: () => alert('Custom Delete'),
            icon: DeleteForeverIcon,
          },
          editMenuItem: {
            displayOrder: 2,
            displayText: 'Edit',
            clickHandler: () => alert('Custom Edit'),
            icon: EditIcon,
          },
        }}
        slots={{
          deleteMenuItem: CustomHeaderColumnMenuItem,
          editMenuItem: CustomHeaderColumnMenuItem,
        }}
      />
    );
  }

  return <GridColumnMenu {...props} />;
}
