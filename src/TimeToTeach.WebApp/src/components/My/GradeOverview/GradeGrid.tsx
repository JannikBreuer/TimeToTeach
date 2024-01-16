import { FunctionComponent, useEffect, useMemo, useState } from 'react';
import { Button, Link, Skeleton, Tooltip } from '@mui/material';
import {
  DataGrid,
  GridCellParams,
  GridColDef,
  GridRenderCellParams,
  MuiEvent,
} from '@mui/x-data-grid';
import dayjs from 'dayjs';

import { GradeType } from '../../../types/my/grade/gradeType';
import { Student } from '../../../types/my/student/student';
import { getGradeWithSignByGradePoints } from '../../../helpers/gradeFormatter';
import { useDialog } from '../../../providers/DialogContext';
import { useCourse } from '../../../providers/CourseContext';
import { Grade } from '../../../types/my/grade/grade';
import { useDeleteGrade } from '../../../hooks/mutation/Grade/useDeleteGrade';
import { GridBoxWithCenteredContent } from '../../Common/Box/GridBoxWithCenteredContent';
import { CalculatedGrade } from '../../../types/my/grade/calculatedGrade';
import { useAverageGrades } from '../../../hooks/queries/Performance/useAverageGrades';
import { usePerformancesByGradeType } from '../../../hooks/queries/Performance/usePerformancesByGradeType';
import { DateRange } from '../../Common/Date/DateRangePicker';
import { ContentLoadingError } from '../../Common/Error/ContentLoadingError';
import { getStudentNameLabel } from '../../../helpers/studentHelper';
import { routes } from '../../../routes';

import { GradePicker } from './GradePicker';
import { CreatePerformanceEntryDialog } from './CreatePerformanceEntryDialog';
import { GradeGridColumnHeader } from './GradeGridColumnHeader';

type GradeGridProps = {
  selectedGradeType: GradeType;
  existingStudents: Student[];
  filterDateRange: DateRange;
};

export const GradeGrid: FunctionComponent<GradeGridProps> = ({
  selectedGradeType,
  existingStudents,
  filterDateRange,
}) => {
  const { setDialog } = useDialog();

  const { currentCourse } = useCourse();

  const { mutate: deleteGrade } = useDeleteGrade();

  const [columns, setColumns] = useState<GridColDef[]>([]);

  const {
    isLoading: isLoadingAverageGrades,
    isError: isErrorLoadingAverageGrades,
    data: averageGrades,
  } = useAverageGrades({
    courseId: currentCourse.id,
    type: selectedGradeType,
    from: filterDateRange.startDate,
    to: filterDateRange.endDate,
  });

  const {
    isLoading: isLoadingPerformances,
    data: performances,
    isError: isErrorLoadingPerformances,
  } = usePerformancesByGradeType({
    courseId: currentCourse.id,
    type: selectedGradeType,
  });

  const filteredPerformances = useMemo(() => {
    if (performances) {
      return performances.filter(
        (x) =>
          dayjs(x.createdAtFilterDate).isSameOrBefore(
            filterDateRange.endDate,
            'day',
          ) &&
          dayjs(x.createdAtFilterDate).isSameOrAfter(
            filterDateRange.startDate,
            'day',
          ),
      );
    }

    return [];
  }, [performances, filterDateRange.endDate, filterDateRange.startDate]);

  useEffect(() => {
    const gradeColumns: GridColDef[] = [];

    // render existing entries
    filteredPerformances.forEach((performanceEntry) => {
      gradeColumns.unshift({
        field: performanceEntry.id,
        headerName: performanceEntry.displayName,
        type: 'number',
        width: 90,
        renderCell: (params: GridRenderCellParams<Grade>) => {
          if (params.value?.comment) {
            return (
              <Tooltip title={params.value.comment}>
                <div style={{ height: '100%', width: '100%' }}>
                  <GridBoxWithCenteredContent
                    text={getGradeWithSignByGradePoints(
                      params.value.gradePoints,
                    )}
                    isClickable
                  />
                </div>
              </Tooltip>
            );
          }

          if (params.value?.gradePoints) {
            return (
              <GridBoxWithCenteredContent
                text={getGradeWithSignByGradePoints(params.value.gradePoints)}
                isClickable
              />
            );
          }

          return <GridBoxWithCenteredContent isClickable />;
        },
      });
    });

    // add default columns and existing entries
    setColumns([
      {
        field: 'name',
        headerName: 'Name',
        width: 130,
        renderCell: (params: GridRenderCellParams<any, string>) => {
          return (
            <Link
              href={`${routes.my.course.getAbsoluteStudentDetailUrl(
                currentCourse.id,
                params.id,
              )}/${routes.my.course.studentDetail}`}
              sx={{ color: 'primary.dark' }}
              underline="always"
            >
              {params.value}
            </Link>
          );
        },
      },
      {
        field: 'avgGrade',
        headerName: 'Average grade',
        width: 130,
        renderCell: (params: GridRenderCellParams<CalculatedGrade>) => {
          return (
            <GridBoxWithCenteredContent
              isClickable={false}
              text={
                params.value &&
                getGradeWithSignByGradePoints(params.value?.gradePoints)
              }
            />
          );
        },
      },
      ...gradeColumns,
    ]);
  }, [filteredPerformances, existingStudents]);

  if (isLoadingAverageGrades || isLoadingPerformances) {
    return <Skeleton />;
  }

  if (isErrorLoadingAverageGrades || isErrorLoadingPerformances) {
    return <ContentLoadingError errorMessage="Failed loading grades." />;
  }

  const getGradeFromStudent = (studentId: string, performanceId: string) => {
    const performanceEntry = filteredPerformances.find(
      (x) => x.id === performanceId,
    );

    if (!performanceEntry) {
      throw new Error(
        `Couldn't find a performance with the id '${performanceId}'!`,
      );
    }

    const existingGrade = performanceEntry.grades.find(
      (x) => x.relatedStudentId === studentId,
    );

    return existingGrade ? existingGrade : null;
  };

  const handleCellDoubleClick = (params: GridCellParams) => {
    if (params.field === 'name' || params.field === 'avgGrade') {
      return;
    }

    const currentGrade = getGradeFromStudent(
      params.id.toString(),
      params.field,
    );

    const currentGradeWithSign: string | null =
      currentGrade === null
        ? null
        : getGradeWithSignByGradePoints(currentGrade.gradePoints);

    setDialog({
      dialogComponent: GradePicker,
      params: {
        selectedGrade: {
          gradeType: selectedGradeType,
          relatedPerformanceId: params.field,
          relatedStudentId: params.id,
          currentGradeWithSign,
          relatedCourseId: currentCourse.id,
          gradeId: currentGrade?.id,
          gradeComment: currentGrade?.comment,
        },
      },
    });
  };

  const rows = existingStudents.map((student) => ({
    id: student.id,
    name: getStudentNameLabel(student),
    avgGrade: averageGrades?.find((x) => x.studentId == student.id),
    ...filteredPerformances.reduce(
      (acc, performanceEntry) => ({
        ...acc,
        [performanceEntry.id]: getGradeFromStudent(
          student.id,
          performanceEntry.id,
        ),
      }),
      {},
    ),
  }));

  const handleAddPerformance = () => {
    setDialog({
      dialogComponent: CreatePerformanceEntryDialog,
      params: {
        courseId: currentCourse.id,
        gradeType: selectedGradeType,
      },
    });
  };

  return (
    <>
      <Button variant="contained" onClick={handleAddPerformance}>
        Add Performance
      </Button>
      <DataGrid
        columns={columns}
        rows={rows}
        slotProps={{ columnMenu: { gradeType: selectedGradeType } }}
        slots={{ columnMenu: GradeGridColumnHeader }}
        sx={{ mt: 2 }}
        autoHeight
        hideFooter
        onCellDoubleClick={handleCellDoubleClick}
        onCellKeyDown={(
          params: GridCellParams,
          event: MuiEvent<React.KeyboardEvent>,
        ) => {
          if (event.key === 'Delete') {
            const currentGrade = getGradeFromStudent(
              params.id.toString(),
              params.field,
            );

            if (currentGrade !== null) {
              deleteGrade({
                gradeId: currentGrade.id,
                relatedCourseId: currentCourse.id,
                relatedPerformanceId: currentGrade.relatedPerformanceId,
                gradeType: selectedGradeType,
                relatedStudentId: currentGrade.relatedStudentId,
              });
            }
          }
        }}
      />
    </>
  );
};
