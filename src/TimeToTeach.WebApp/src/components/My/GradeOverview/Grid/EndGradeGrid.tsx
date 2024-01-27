import { Skeleton } from '@mui/material';
import { FunctionComponent } from 'react';
import { DataGrid, GridColDef, GridRenderCellParams } from '@mui/x-data-grid';

import { useGradeSummaries } from '../../../../hooks/queries/Performance/useGradeSummaries';
import { DateRange } from '../../../Common/Date/DateRangePicker';
import { useCourse } from '../../../../providers/CourseContext';
import { ContentLoadingError } from '../../../Common/Error/ContentLoadingError';
import { Student } from '../../../../types/my/student/student';
import { getGradeWithSignByGradePoints } from '../../../../helpers/gradeFormatter';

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
      minWidth: 200,
    },
    {
      field: 'averageOralGradePoints',
      headerName: 'Average Oral Grade',
      sortable: true,
      minWidth: 200,
    },
    {
      field: 'averageWrittenGradePoints',
      headerName: 'Average Written Grade',
      sortable: true,
      minWidth: 200,
    },
    {
      field: 'averageDeliveryGradePoints',
      headerName: 'Average Delivery Grade',
      sortable: true,
      minWidth: 200,
    },
  ];

  const rows = existingStudents.map((x) => {
    const gradeSummary = gradeSummaries.find((y) => y.studentId === x.id);

    return {
      id: x.id,
      studentName: x,
      endGradePoints:
        gradeSummary?.endGradePoints &&
        getGradeWithSignByGradePoints(gradeSummary.endGradePoints),
      averageOralGradePoints:
        gradeSummary?.averageOralGradePoints &&
        getGradeWithSignByGradePoints(gradeSummary.averageOralGradePoints),
      averageWrittenGradePoints:
        gradeSummary?.averageWrittenGradePoints &&
        getGradeWithSignByGradePoints(gradeSummary.averageWrittenGradePoints),
      averageDeliveryGradePoints:
        gradeSummary?.averageDeliveryGradePoints &&
        getGradeWithSignByGradePoints(gradeSummary.averageDeliveryGradePoints),
    };
  });

  return <DataGrid columns={columns} rows={rows} autoHeight hideFooter />;
};
