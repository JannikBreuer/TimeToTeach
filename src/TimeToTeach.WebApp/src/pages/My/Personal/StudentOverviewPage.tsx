import {
  Box,
  Button,
  IconButton,
  Skeleton,
  Stack,
  Typography,
} from '@mui/material';
import {
  GridColDef,
  GridRowSelectionModel,
  GridRowParams,
} from '@mui/x-data-grid';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import ImportContactsIcon from '@mui/icons-material/ImportContacts';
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
import { ImportStudentsDialog } from '../../../components/My/StudentOverview/ImportStudentsDialog';

export const StudentOverview = () => {
  const {
    data: classes,
    isPending: isLoadingClasses,
    isError: isErrorLoadingClasses,
  } = useClasses();

  const {
    data: students,
    isPending: isLoadingStudents,
    isError: isErrorLoadingStudents,
  } = useStudents();

  const { setDialog, closeDialog } = useDialog();

  const { handleSubmit } = useForm();

  const { isPending: isDeletingStudents, mutate: deleteStudents } =
    useDeleteStudents({
      onSuccessCallback: () => {
        closeDialog();
      },
    });

  const openEditDialog = (studentId: string) => {
    // open modal
    setDialog({
      dialogComponent: EditStudentDialog,
      params: {
        existingClasses: classes,
        existingStudents: students,
        currentEditStudent: students?.filter((s) => s.id == studentId)[0],
      },
    });
  };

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
      valueGetter: (row) => {
        const date = row as Dayjs;

        return date.toDate();
      },
    },
    {
      field: 'classes',
      headerName: 'Classes',
      sortable: false,
      type: 'string',
      valueGetter: (classes: string[]) => classes.join(', '),
      minWidth: 200,
    },
    {
      field: 'edit',
      headerName: '',
      sortable: false,
      renderCell: (params) => {
        return (
          <IconButton
            onClick={(e) => {
              e.stopPropagation();
              openEditDialog(params.row.id);
            }}
          >
            <EditIcon />
          </IconButton>
        );
      },
    },
  ];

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
          <Stack direction="row" justifyContent="flex-end" spacing={2}>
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
            <Button
              endIcon={<ImportContactsIcon />}
              variant="contained"
              onClick={() => {
                setDialog({
                  dialogComponent: ImportStudentsDialog,
                  params: {
                    existingClasses: classes,
                    existingStudents: students,
                  },
                });
              }}
            >
              Import Students
            </Button>
          </Stack>
          <TeachDataGrid
            columnVisibilityModel={{ id: false }}
            columns={columns}
            rows={students}
            onDelete={handleDeleteClicked}
          />
        </Box>
      )}
      <BackdropLoadingSpinner isLoading={isDeletingStudents} />
    </PersonalContainer>
  );
};
