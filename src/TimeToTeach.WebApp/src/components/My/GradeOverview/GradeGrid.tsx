import { FunctionComponent, useEffect, useMemo, useState } from 'react';
import { Button, Skeleton, Tooltip } from '@mui/material';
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
import { CalculatedGrade } from '../../../types/my/grade/averageGrade';
import { useAverageGrades } from '../../../hooks/queries/Grade/useAverageGrades';
import { useCourseGradeEntries } from '../../../hooks/queries/CourseGradeEntry/useCourseGradeEntries';
import { DateRange } from '../../Common/Date/DateRangePicker';
import { ContentLoadingError } from '../../Common/Error/ContentLoadingError';
import { getStudentNameLabel } from '../../../helpers/studentHelper';

import { GradePicker } from './GradePicker';
import { CreateCourseGradeEntryDialog } from './CreateCourseGradeEntryDialog';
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
    isLoading: isLoadingCourseGradeEntries,
    data: courseGradeEntries,
    isError: isErrorLoadingCourseGradeEntries,
  } = useCourseGradeEntries({
    courseId: currentCourse.id,
    type: selectedGradeType,
  });

  const filteredCourseGradeEntries = useMemo(() => {
    if (courseGradeEntries) {
      return courseGradeEntries.filter(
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
  }, [courseGradeEntries, filterDateRange.endDate, filterDateRange.startDate]);

  useEffect(() => {
    const gradeColumns: GridColDef[] = [];

    // render existing entries
    filteredCourseGradeEntries.forEach((courseGradeEntry) => {
      gradeColumns.unshift({
        field: courseGradeEntry.id,
        headerName: courseGradeEntry.displayName,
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
  }, [filteredCourseGradeEntries, existingStudents]);

  if (isLoadingAverageGrades || isLoadingCourseGradeEntries) {
    return <Skeleton />;
  }

  if (isErrorLoadingAverageGrades || isErrorLoadingCourseGradeEntries) {
    return <ContentLoadingError errorMessage="Failed loading grades." />;
  }

  const getGradeFromStudent = (
    studentId: string,
    courseGradeEntryId: string,
  ) => {
    const courseGradeEntry = filteredCourseGradeEntries.find(
      (x) => x.id === courseGradeEntryId,
    );

    if (!courseGradeEntry) {
      throw new Error(
        `Couldn't find a course entry with the id '${courseGradeEntryId}'!`,
      );
    }

    const existingGrade = courseGradeEntry.grades.find(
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
          relatedCourseGradeEntryId: params.field,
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
    ...filteredCourseGradeEntries.reduce(
      (acc, courseGradeEntry) => ({
        ...acc,
        [courseGradeEntry.id]: getGradeFromStudent(
          student.id,
          courseGradeEntry.id,
        ),
      }),
      {},
    ),
  }));

  const handleAddGradesColumn = () => {
    setDialog({
      dialogComponent: CreateCourseGradeEntryDialog,
      params: {
        courseId: currentCourse.id,
        gradeType: selectedGradeType,
      },
    });
  };

  return (
    <>
      <Button variant="contained" onClick={handleAddGradesColumn}>
        Add Grades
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
                gradeType: selectedGradeType,
              });
            }
          }
        }}
      />
    </>
  );
};
