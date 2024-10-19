import { FunctionComponent, useEffect, useState } from 'react';
import {
  DataGrid,
  GridActionsCellItem,
  GridColDef,
  GridPreProcessEditCellProps,
  GridRenderCellParams,
  GridRowClassNameParams,
  GridRowId,
  GridRowModel,
  GridRowParams,
  GridValidRowModel,
} from '@mui/x-data-grid';
import { Alert, Box } from '@mui/material';
import { makeStyles } from '@mui/styles';
import DeleteIcon from '@mui/icons-material/DeleteOutlined';

import { StudentWithClassNames } from '../../../types/my/student/studentWithClassNames';
import { CreateOrUpdateStudent } from '../../../types/my/student/createOrUpdateStudent';

type StudentImportListProps = {
  existingStudents: StudentWithClassNames[];
  newStudents: CreateOrUpdateStudent[];
};

const useStyles = makeStyles(() => ({
  errorCell: {
    backgroundColor: 'red',
    color: 'white', // optional, for better text visibility
  },
}));

export const StudentImportList: FunctionComponent<StudentImportListProps> = ({
  newStudents,
}) => {
  const cellCssClasses = useStyles();

  const [students, setStudents] =
    useState<CreateOrUpdateStudent[]>(newStudents);

  const handleDelete = (row: any) => {
    setStudents(
      students.filter(
        (x) => x.firstName != row.firstName || x.lastName != row.lastName,
      ),
    );
  };

  const columns: GridColDef[] = [
    {
      field: 'firstName',
      headerName: 'First Name',
      editable: true,
      flex: 1,
      preProcessEditCellProps: (params: GridPreProcessEditCellProps) => {
        const hasError = params.props.value.length > 0;

        return { ...params.props, error: hasError };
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
      headerName: 'Actions',
      cellClassName: 'actions',
      flex: 0.5,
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
    <Box>
      <DataGrid
        columns={columns}
        editMode="row"
        getRowId={(row) => row.firstName + row.lastName}
        rows={students}
        sx={{ mb: 2 }}
      />
      <Alert severity="warning">
        Studenten die bereits existieren werden nicht nochmal importiert.
      </Alert>
    </Box>
  );
};
