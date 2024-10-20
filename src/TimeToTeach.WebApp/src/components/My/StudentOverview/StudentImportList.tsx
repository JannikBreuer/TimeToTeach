import { FunctionComponent, useState } from 'react';
import {
  DataGrid,
  GridActionsCellItem,
  GridColDef,
  GridEditInputCell,
  GridPreProcessEditCellProps,
  GridRenderEditCellParams,
} from '@mui/x-data-grid';
import { Alert, Box, styled, TextField } from '@mui/material';
import DeleteIcon from '@mui/icons-material/DeleteOutlined';
import Tooltip, { tooltipClasses, TooltipProps } from '@mui/material/Tooltip';

import { StudentWithClassNames } from '../../../types/my/student/studentWithClassNames';
import { CreateOrUpdateStudent } from '../../../types/my/student/createOrUpdateStudent';

type StudentImportListProps = {
  existingStudents: StudentWithClassNames[];
  newStudents: CreateOrUpdateStudent[];
  updateNewStudent: (updatedStudent: CreateOrUpdateStudent) => void;
};

const StyledTooltip = styled(({ className, ...props }: TooltipProps) => (
  <Tooltip {...props} classes={{ popper: className }} />
))(({ theme }) => ({
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: theme.palette.error.main,
    color: theme.palette.error.contrastText,
  },
}));

function StyledInputCell(props: GridRenderEditCellParams) {
  const { error } = props;

  return (
    <StyledTooltip open={!!error} title={error}>
      <GridEditInputCell {...props} />
    </StyledTooltip>
  );
}

export const StudentImportList: FunctionComponent<StudentImportListProps> = ({
  newStudents,
  updateNewStudent,
}) => {
  const [students, setStudents] =
    useState<CreateOrUpdateStudent[]>(newStudents);

  const handleDelete = (row: any) => {
    setStudents(
      students.filter(
        (x) => x.firstName != row.firstName || x.lastName != row.lastName,
      ),
    );
  };

  const handleUpdateStudent = (
    studentId: string,
    fieldName: string,
    newValue: string,
  ) => {
    const studentToUpdate = students.filter((x) => x.id == studentId)[0];

    const updateStudent: CreateOrUpdateStudent = {
      ...studentToUpdate,
      [fieldName]: newValue,
    };

    console.log('Update Student');
    updateNewStudent(updateStudent);
  };

  const columns: GridColDef[] = [
    {
      field: 'firstName',
      headerName: 'First Name',
      editable: true,
      flex: 1,
      renderEditCell: StyledInputCell,
      preProcessEditCellProps: (params: GridPreProcessEditCellProps) => {
        const hasError = params.props.value.length <= 0;

        return {
          ...params.props,
          error: hasError ? 'First Name is required' : null,
        };
      },
    },
    {
      field: 'lastName',
      headerName: 'Last Name',
      flex: 1,
      editable: true,
      preProcessEditCellProps: (params: GridPreProcessEditCellProps) => {
        const hasError = params.props.value.length > 0;

        return { ...params.props, error: hasError };
      },
    },
    {
      field: 'actions',
      type: 'actions',
      cellClassName: 'actions',
      flex: 0.3,
      getActions: ({ row }) => {
        return [
          <GridActionsCellItem
            key="Delete"
            icon={<DeleteIcon />}
            label="Delete"
            onClick={() => handleDelete(row)}
          />,
        ];
      },
    },
  ];

  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ height: 400, width: '100%', mb: 2 }}>
        <DataGrid
          columns={columns}
          getRowId={(row) => row.id}
          rows={students}
          autoPageSize
          onCellEditStop={(params, _) =>
            handleUpdateStudent(
              params.id.toString(),
              params.field,
              params.value,
            )
          }
        />
      </Box>

      <Alert severity="warning">
        Studenten die bereits existieren werden, nicht nochmal importiert.
      </Alert>
    </Box>
  );
};
