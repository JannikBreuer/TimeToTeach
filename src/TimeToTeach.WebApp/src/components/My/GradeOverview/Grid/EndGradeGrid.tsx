import { Skeleton } from '@mui/material';
import { FunctionComponent } from 'react';
import { DataGrid, GridColDef, GridRenderCellParams } from '@mui/x-data-grid';

import { useGradeSummaries } from '../../../../hooks/queries/Performance/useGradeSummaries';
import { DateRange } from '../../../Common/Date/DateRangePicker';
import { useCourse } from '../../../../providers/CourseContext';
import { ContentLoadingError } from '../../../Common/Error/ContentLoadingError';
import { Student } from '../../../../types/my/student/student';
import { getGradeWithSignByGradePoints } from '../../../../helpers/gradeFormatter';
import { GridBoxWithCenteredContent } from '../../../Common/Box/GridBoxWithCenteredContent';

import { StudentCell } from './StudentCell';

type EndGradeGridProps = {
  filterDateRange: DateRange;
  existingStudents: Student[];
};

export const EndGradeGrid: FunctionComponent<EndGradeGridProps> = ({
  filterDateRange,
  existingStudents,
}) => {
  const { currentCourse } = useCourse();

  const {
    isLoading: isLoadingGradeSummaries,
    isError: isErrorLoadingGradeSummaries,
    data: gradeSummaries,
  } = useGradeSummaries({
    courseId: currentCourse.id,
    from: filterDateRange.from,
    to: filterDateRange.to,
  });

  if (isErrorLoadingGradeSummaries) {
    return (
      <ContentLoadingError errorMessage="Failed to load grade summaries!" />
    );
  }

  if (isLoadingGradeSummaries) {
    return <Skeleton />;
  }

  const columns: GridColDef[] = [
    {
      field: 'studentName',
      headerName: 'Name',
      sortable: true,
      minWidth: 200,
      renderCell: (params: GridRenderCellParams<Student>) => {
        return (
          <StudentCell courseId={currentCourse.id} student={params.value} />
        );
      },
    },
    {
      field: 'endGradePoints',
      headerName: 'End Grade',
      sortable: true,
      width: 100,
      renderCell: (params: GridRenderCellParams) => {
        return (
          <GridBoxWithCenteredContent
            text={params.value && getGradeWithSignByGradePoints(params.value)}
            isClickable
          />
        );
      },
    },
    {
      field: 'averageOralGradePoints',
      headerName: 'Average Oral Grade',
      sortable: true,
      width: 150,
      renderCell: (params: GridRenderCellParams) => {
        return (
          <GridBoxWithCenteredContent
            text={params.value && getGradeWithSignByGradePoints(params.value)}
            isClickable
          />
        );
      },
    },
    {
      field: 'averageWrittenGradePoints',
      headerName: 'Average Written Grade',
      sortable: true,
      width: 180,
      renderCell: (params: GridRenderCellParams) => {
        return (
          <GridBoxWithCenteredContent
            text={params.value && getGradeWithSignByGradePoints(params.value)}
            isClickable
          />
        );
      },
    },
    {
      field: 'averageDeliveryGradePoints',
      headerName: 'Average Delivery Grade',
      sortable: true,
      width: 180,
      align: 'center',
      renderCell: (params: GridRenderCellParams) => {
        return (
          <GridBoxWithCenteredContent
            text={params.value && getGradeWithSignByGradePoints(params.value)}
            isClickable
          />
        );
      },
    },
  ];

  const rows = existingStudents.map((x) => {
    const gradeSummary = gradeSummaries.find((y) => y.studentId === x.id);

    return {
      id: x.id,
      studentName: x,
      endGradePoints: gradeSummary?.endGradePoints,
      averageOralGradePoints: gradeSummary?.averageOralGradePoints,
      averageWrittenGradePoints: gradeSummary?.averageWrittenGradePoints,
      averageDeliveryGradePoints: gradeSummary?.averageDeliveryGradePoints,
    };
  });

  return <DataGrid columns={columns} rows={rows} autoHeight hideFooter />;
};
