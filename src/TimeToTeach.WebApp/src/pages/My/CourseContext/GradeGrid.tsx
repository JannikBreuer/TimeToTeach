import { FunctionComponent, useEffect, useState } from 'react';
import { Button, Tooltip } from '@mui/material';
import {
  DataGrid,
  GridCellParams,
  GridColDef,
  GridRenderCellParams,
  MuiEvent,
} from '@mui/x-data-grid';

import { CourseGradeEntry } from '../../../types/my/courseGradeEntry';
import { GradeType } from '../../../types/my/gradeType';
import { Student } from '../../../types/my/student';
import { getGradeWithSignByGradePoints } from '../../../helpers/gradeFormatter';
import { useDialog } from '../../../providers/DialogContext';
import { useCourse } from '../../../providers/CourseContext';
import { Grade } from '../../../types/my/grade';
import { useDeleteGrade } from '../../../hooks/mutation/Grade/useDeleteGrade';

import { GridBoxWithCenteredContent } from './GridBoxWithCenteredContent';
import { GradePicker } from './GradePicker';
import { CreateCourseGradeEntryDialog } from './CreateCourseGradeEntryDialog';

type GradeGridProps = {
  selectedGradeType: GradeType;
  existingStudents: Student[];
  existingCourseGradeEntries: CourseGradeEntry[];
};

export const GradeGrid: FunctionComponent<GradeGridProps> = ({
  selectedGradeType,
  existingCourseGradeEntries,
  existingStudents,
}) => {
  const { setDialog } = useDialog();

  const { currentClass, currentSubject } = useCourse();

  const { mutate: deleteGrade } = useDeleteGrade();

  const [columns, setColumns] = useState<GridColDef[]>([]);

  useEffect(() => {
    const gradeColumns: GridColDef[] = [];

    existingCourseGradeEntries.forEach((courseGradeEntry) => {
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
        renderCell: (params: GridRenderCellParams<number>) => {
          return <GridBoxWithCenteredContent text={params.value?.toString()} />;
        },
      },
      ...gradeColumns,
    ]);
  }, [existingCourseGradeEntries, existingStudents]);

  const getGradeFromStudent = (
    studentId: string,
    courseGradeEntryId: string,
  ) => {
    const courseGradeEntry = existingCourseGradeEntries.find(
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
    avgGrade: 1,
    ...existingCourseGradeEntries.reduce(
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

function calculateAvargeGrade(grades: number[]) {
  if (grades.length === 0) {
    return;
  }

  const sum = grades.reduce((sum, p) => sum + p);

  return getGradeWithSignByGradePoints(Math.round(sum / grades.length));
}
