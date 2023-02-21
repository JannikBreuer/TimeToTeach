import { Box, Button } from '@mui/material';
import { GridColDef } from '@mui/x-data-grid';
import AddIcon from '@mui/icons-material/Add';

import { PersonalContainer } from '../../components/Common/Container/PersonalContainer';
import { TeachDataGrid } from '../../components/Common/Grid/TeachDataGrid';
import { Student } from '../../types/my/student';
import { routes } from '../../routes';

export const StudentOverview = () => {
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
      field: 'dateCreated',
      headerName: 'Date Created',
      sortable: true,
      type: 'dateTime',
    },
  ];

  const rows: Student[] = [
    {
      firstName: 'Jannik',
      lastName: 'Breuer',
      dateCreated: '01.11.2023',
      id: 'TesterId',
    },
    {
      firstName: 'Jannik',
      lastName: 'Breuer',
      dateCreated: '01.11.2023',
      id: 'TesterId1',
    },
    {
      firstName: 'Jannik',
      lastName: 'Breuer',
      dateCreated: '01.11.2023',
      id: 'TesterId2',
    },
    {
      firstName: 'Jannik',
      lastName: 'Breuer',
      dateCreated: '01.11.2023',
      id: 'TesterId3',
    },
    {
      firstName: 'Jannik',
      lastName: 'Breuer',
      dateCreated: '01.11.2023',
      id: 'TesterId4',
    },
    {
      firstName: 'Jannik',
      lastName: 'Breuer',
      dateCreated: '01.11.2023',
      id: 'TesterId5',
    },
    {
      firstName: 'Jannik',
      lastName: 'Breuer',
      dateCreated: '01.11.2023',
      id: 'TesterId6',
    },
    {
      firstName: 'Jannik',
      lastName: 'Breuer',
      dateCreated: '01.11.2023',
      id: 'TesterId7',
    },
    {
      firstName: 'Jannik',
      lastName: 'Breuer',
      dateCreated: '01.11.2023',
      id: 'TesterId8',
    },
    {
      firstName: 'Jannik',
      lastName: 'Breuer',
      dateCreated: '01.11.2023',
      id: 'TesterId9',
    },
    {
      firstName: 'Jannik',
      lastName: 'Breuer',
      dateCreated: '01.11.2023',
      id: 'TesterId10',
    },
    {
      firstName: 'Jannik',
      lastName: 'Breuerrrrrrrrrrrrrr',
      dateCreated: '01.11.2023',
      id: 'TesterId11',
    },
  ];

  return (
    <PersonalContainer title="Students">
      <Box sx={{ mb: 1 }} textAlign="right">
        <Button endIcon={<AddIcon />} variant="contained">
          Add Student
        </Button>
      </Box>
      <TeachDataGrid columns={columns} rows={rows} />
    </PersonalContainer>
  );
};
