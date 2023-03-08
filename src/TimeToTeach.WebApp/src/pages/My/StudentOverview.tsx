import { Box, Button, Skeleton, Typography } from '@mui/material';
import { GridColDef, GridValueGetterParams } from '@mui/x-data-grid';
import AddIcon from '@mui/icons-material/Add';

import { PersonalContainer } from '../../components/Common/Container/PersonalContainer';
import { TeachDataGrid } from '../../components/Common/Grid/TeachDataGrid';
import { useDialog } from '../../providers/DialogContext';
import { CreateStudentDialog } from '../../components/My/StudentOverview/CreateStudentDialog';
import { useClasses } from '../../hooks/queries/useClasses';
import { useStudents } from '../../hooks/queries/useStudents';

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

  const columns: GridColDef[] = [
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
                    classNames: classes.map((x) => x.name),
                  },
                });
              }}
            >
              Add Student
            </Button>
          </Box>
          <TeachDataGrid columns={columns} rows={students} />
        </Box>
      )}
    </PersonalContainer>
  );
};
