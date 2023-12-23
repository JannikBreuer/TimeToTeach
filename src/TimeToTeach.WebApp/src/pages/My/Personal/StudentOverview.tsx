import { Box, Button, Skeleton, Typography } from '@mui/material';
import {
  GridColDef,
  GridRowParams,
  GridRowSelectionModel,
  GridValueGetterParams,
} from '@mui/x-data-grid';
import AddIcon from '@mui/icons-material/Add';
import { useForm } from 'react-hook-form';
import { Dayjs } from 'dayjs';

import { PersonalContainer } from '../../../components/Common/Container/PersonalContainer';
import { TeachDataGrid } from '../../../components/Common/DataGrid/TeachDataGrid';
import { useDialog } from '../../../providers/DialogContext';
import { CreateStudentDialog } from '../../../components/My/StudentOverview/CreateStudentDialog';
import { useClasses } from '../../../hooks/queries/Class/useClasses';
import { useStudents } from '../../../hooks/queries/Student/useStudents';
import { EditStudentDialog } from '../../../components/My/StudentOverview/EditStudentDialog';
import { useDeleteStudents } from '../../../hooks/mutation/Student/useDeleteStudents';
import { SimpleFormDialog } from '../../../components/Common/Dialog/SimpleFormDialog';
import { BackdropLoadingSpinner } from '../../../components/Common/Loading/BackdropLoadingSpinner';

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

  const { setDialog, closeDialog } = useDialog();

  const { handleSubmit } = useForm();

  const { isLoading: isDeletingStudents, mutate: deleteStudents } =
    useDeleteStudents({
      onSuccessCallback: () => {
        closeDialog();
      },
    });

  const columns: GridColDef[] = [
    {
      field: 'id',
      hideable: false,
    },
    {
      field: 'firstName',
      headerName: 'First Name',
      sortable: true,
      minWidth: 200,
    },
    {
      field: 'lastName',
      headerName: 'Last Name',
      sortable: true,
      minWidth: 200,
    },
    {
      field: 'createdAt',
      headerName: 'Date Created',
      sortable: true,
      type: 'dateTime',
      minWidth: 200,
      valueGetter: ({ row }) => {
        const date = row.createdAt as Dayjs;

        return date.toDate();
      },
    },
    {
      field: 'classes',
      headerName: 'Classes',
      sortable: false,
      type: 'string',
      valueGetter: (params: GridValueGetterParams) =>
        params.row.classes.join(', '),
      minWidth: 200,
    },
  ];

  const handleRowClicked = (params: GridRowParams) => {
    // open modal
    setDialog({
      dialogComponent: EditStudentDialog,
      params: {
        existingClasses: classes,
        existingStudents: students,
        currentEditStudent: students?.filter((s) => s.id == params.row.id)[0],
      },
    });
  };

  const handleDeleteClicked = (selectedRows: GridRowSelectionModel) => {
    setDialog({
      dialogComponent: SimpleFormDialog,
      params: {
        isLoading: false,
        onSubmit: handleSubmit(() => {
          deleteStudents({ studentIds: selectedRows as string[] });
        }),
        submitParams: { studentIds: selectedRows as string[] },
        dialogContentText:
          'Are you sure you want to delete the selected students?',
        dialogTitle: 'Delete Students',
        onClose: closeDialog,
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
                  dialogComponent: CreateStudentDialog,
                  params: {
                    existingClasses: classes,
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
            onDelete={handleDeleteClicked}
            onRowDoubleClick={handleRowClicked}
          />
        </Box>
      )}
      <BackdropLoadingSpinner isLoading={isDeletingStudents} />
    </PersonalContainer>
  );
};
