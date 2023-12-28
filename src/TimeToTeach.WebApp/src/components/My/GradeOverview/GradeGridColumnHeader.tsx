import { GridColumnMenuProps, GridColumnMenu } from '@mui/x-data-grid';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import EditIcon from '@mui/icons-material/Edit';
import { FunctionComponent } from 'react';
import { ColumnMenuPropsOverrides } from '@mui/x-data-grid/models';

import { CustomHeaderColumnMenuItem } from '../../Common/DataGrid/CustomHeaderColumnMenuItem';
import { useDialog } from '../../../providers/DialogContext';
import { GradeType } from '../../../types/my/grade/gradeType';
import { useDeletePerformanceEntry } from '../../../hooks/mutation/Performance/useDeletePerformanceEntry';
import { useCourse } from '../../../providers/CourseContext';

import { EditPerformanceEntryDialog } from './EditPerformanceEntryDialog';

declare module '@mui/x-data-grid' {
  // eslint-disable-next-line @typescript-eslint/consistent-type-definitions
  interface ColumnMenuPropsOverrides {
    gradeType: GradeType;
  }
}

export const GradeGridColumnHeader: FunctionComponent<
  GridColumnMenuProps & ColumnMenuPropsOverrides
> = (props) => {
  const { colDef, gradeType } = props;

  const performanceId = colDef.field;

  const { setDialog } = useDialog();

  const { currentCourse } = useCourse();

  const {
    mutate: deletePerformanceEntry,
    isLoading: isDeletingPerformanceEntry,
  } = useDeletePerformanceEntry();

  if (colDef.field != 'name' && colDef.field != 'avgGrade') {
    return (
      <GridColumnMenu
        {...props}
        slotProps={{
          deleteMenuItem: {
            clickHandler: () =>
              deletePerformanceEntry({
                performanceId,
                courseId: currentCourse.id,
                gradeType,
              }),
            displayOrder: 1,
            displayText: 'Delete',
            icon: <DeleteForeverIcon />,
          },
          editMenuItem: {
            displayOrder: 2,
            displayText: 'Edit',
            clickHandler: () =>
              setDialog({
                dialogComponent: EditPerformanceEntryDialog,
                params: {
                  courseId: currentCourse.id,
                  gradeType,
                  performanceId,
                },
              }),
            icon: <EditIcon />,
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
};
