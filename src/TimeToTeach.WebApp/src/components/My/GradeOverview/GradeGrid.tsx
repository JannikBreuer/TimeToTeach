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

import { GradeType } from '../../../types/my/gradeType';
import { Student } from '../../../types/my/student';
import { getGradeWithSignByGradePoints } from '../../../helpers/gradeFormatter';
import { useDialog } from '../../../providers/DialogContext';
import { useCourse } from '../../../providers/CourseContext';
import { Grade } from '../../../types/my/grade';
import { useDeleteGrade } from '../../../hooks/mutation/Grade/useDeleteGrade';
import { GridBoxWithCenteredContent } from '../../Common/Box/GridBoxWithCenteredContent';
import { CalculatedGrade } from '../../../types/my/averageGrade';
import { useAverageGrades } from '../../../hooks/queries/useAverageGrades';
import { useCourseGradeEntries } from '../../../hooks/queries/useCourseGradeEntries';
import { DateRange } from '../../Common/Date/DateRangePicker';
import { ContentLoadingError } from '../../Common/Error/ContentLoadingError';

import { GradePicker } from './GradePicker';
import { CreateCourseGradeEntryDialog } from './CreateCourseGradeEntryDialog';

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

  const { currentClass, currentSubject } = useCourse();

  const { mutate: deleteGrade } = useDeleteGrade();

  const [columns, setColumns] = useState<GridColDef[]>([]);

  const {
    isLoading: isLoadingAverageGrades,
    isError: isErrorLoadingAverageGrades,
    data: averageGrades,
  } = useAverageGrades({
    subjectId: currentSubject.id,
    classId: currentClass.id,
    type: selectedGradeType,
    from: filterDateRange.startDate,
    to: filterDateRange.endDate,
  });

  const {
    isLoading: isLoadingCourseGradeEntries,
    data: courseGradeEntries,
    isError: isErrorLoadingCourseGradeEntries,
  } = useCourseGradeEntries({
    subjectId: currentSubject.id,
    classId: currentClass.id,
    type: selectedGradeType,
  });

  const filteredCourseGradeEntries = useMemo(() => {
    if (courseGradeEntries) {
      return courseGradeEntries.filter(
        (x) =>
          dayjs(x.createAtFilterDate).isSameOrBefore(
            filterDateRange.endDate,
            'day',
          ) &&
          dayjs(x.createAtFilterDate).isSameOrAfter(
            filterDateRange.startDate,
            'day',
          ),
      );
    }

    return [];
  }, [courseGradeEntries, filterDateRange.endDate, filterDateRange.startDate]);

  useEffect(() => {
    const gradeColumns: GridColDef[] = [];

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
                  />
                </div>
              </Tooltip>
            );
          }

          if (params.value?.gradePoints) {
            return (
              <GridBoxWithCenteredContent
                text={getGradeWithSignByGradePoints(params.value.gradePoints)}
              />
            );
          }
        },
      });
    });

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
    if (params.field == 'name' || params.field == 'avgGrade') {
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
          relatedSubjectId: currentSubject.id,
          relatedClassId: currentClass.id,
          gradeId: currentGrade?.id,
          gradeComment: currentGrade?.comment,
        },
      },
    });
  };

  const rows = existingStudents.map((student) => ({
    id: student.id,
    name: `${student.lastName}, ${student.firstName}`,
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
        subjectId: currentSubject.id,
        classId: currentClass.id,
        gradeType: selectedGradeType,
      },
    });
  };

  return (
    <>
      <Button
        sx={{ my: 2 }}
        variant="contained"
        onClick={handleAddGradesColumn}
      >
        Add Grades
      </Button>
      <DataGrid
        columns={columns}
        rows={rows}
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
                relatedClassId: currentClass.id,
                relatedSubjectId: currentSubject.id,
                gradeType: selectedGradeType,
              });
            }
          }
        }}
      />
    </>
  );
};
