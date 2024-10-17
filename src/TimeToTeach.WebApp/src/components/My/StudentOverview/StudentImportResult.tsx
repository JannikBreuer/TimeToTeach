import { FunctionComponent } from 'react';
import { DataGrid, GridColDef } from '@mui/x-data-grid';

import { CreateOrUpdateStudent } from '../../../types/my/student/createOrUpdateStudent';

type StudentImportResultProps = {
  students: CreateOrUpdateStudent[];
};

const columns: GridColDef[] = [
  { field: 'firstName', headerName: 'Firstname', width: 150 },
  { field: 'lastName', headerName: 'Lastname', width: 150 },
];

export const StudentImportResult: FunctionComponent<
  StudentImportResultProps
> = ({ students }) => {
  return <DataGrid columns={columns} rows={students} />;
};
