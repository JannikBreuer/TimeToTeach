import { Box, Button, Skeleton, Typography } from '@mui/material';
import {
  GridColDef,
  GridRowParams,
  GridValueGetterParams,
} from '@mui/x-data-grid';
import AddIcon from '@mui/icons-material/Add';

import { PersonalContainer } from '../../components/Common/Container/PersonalContainer';
import { TeachDataGrid } from '../../components/Common/Grid/TeachDataGrid';
import { useDialog } from '../../providers/DialogContext';
import { CreateStudentDialog } from '../../components/My/StudentOverview/CreateStudentDialog';
import { useClasses } from '../../hooks/queries/useClasses';
import { useStudents } from '../../hooks/queries/useStudents';
import { EditStudentDialog } from '../../components/My/StudentOverview/EditStudentDialog';

export const StudentOverview = () => {
  const {
    data: classes,
    isLoading: isLoadingClasses,
    isError: isErrorLoadingClasses,
  } = useClasses();

  const {
    data: students,
    isLoading: isLoadingStudents,
    isError: isErrorLoadingStudents,
  } = useStudents();

  let existingClassNames: string[];

  const columns: GridColDef[] = [
    {
      field: 'id',
      hideable: false,
    },
    {
      field: 'firstName',
      headerName: 'First Name',
      sortable: true,
      minWidth: 400,
    },
    {
      field: 'lastName',
      headerName: 'Last Name',
      sortable: true,
      minWidth: 400,
    },
    {
      field: 'createdAt',
      headerName: 'Date Created',
      sortable: true,
      type: 'dateTime',
      minWidth: 400,
    },
    {
      field: 'classes',
      headerName: 'Classes',
      sortable: false,
      type: 'string',
      valueGetter: (params: GridValueGetterParams) =>
        params.row.classes.join(', '),
      minWidth: 400,
    },
  ];

  const { setDialog } = useDialog();

  if (!isLoadingClasses && !isErrorLoadingClasses) {
    existingClassNames = classes.map((x) => x.name);
  }

  const handleRowClicked = (params: GridRowParams) => {
    // open modal
    setDialog({
      modalComponent: EditStudentDialog,
      params: {
        existingClassNames,
        existingStudents: students,
        currentEditStudent: students?.filter((s) => s.id == params.row.id)[0],
      },
    });
  };

  return (
    <PersonalContainer title="Students">
      {isLoadingClasses || isLoadingStudents ? (
        <Skeleton />
      ) : isErrorLoadingStudents || isErrorLoadingClasses ? (
        <Typography> Something went wrong while loading the classes</Typography>
      ) : (
        <Box>
          <Box sx={{ mb: 1 }} textAlign="right">
            <Button
              endIcon={<AddIcon />}
              variant="contained"
              onClick={() => {
                setDialog({
                  modalComponent: CreateStudentDialog,
                  params: {
                    existingClassNames,
                    existingStudents: students,
                  },
                });
              }}
            >
              Add Student
            </Button>
          </Box>
          <TeachDataGrid
            columnVisibilityModel={{ id: false }}
            columns={columns}
            rows={students}
            onRowClick={handleRowClicked}
          />
        </Box>
      )}
    </PersonalContainer>
  );
};
