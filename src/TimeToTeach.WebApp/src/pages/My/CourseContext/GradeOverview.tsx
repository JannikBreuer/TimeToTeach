import {
  Button,
  Skeleton,
  Tab,
  Tabs,
  Tooltip,
  Typography,
} from '@mui/material';
import {
  DataGrid,
  GridCellParams,
  GridColDef,
  GridRenderCellParams,
  MuiEvent,
} from '@mui/x-data-grid';
import { useEffect, useState } from 'react';

import { useStudentsByClass } from '../../../hooks/queries/useStudentsByClass';
import { PersonalContainer } from '../../../components/Common/Container/PersonalContainer';
import { Grade } from '../../../types/my/grade';
import { GradeType } from '../../../types/my/gradeType';
import { useGradesByClassSubjectAndType } from '../../../hooks/queries/useGradesByClassSubjectAndType';
import { useCourse } from '../../../providers/CourseContext';
import { useDeleteGrade } from '../../../hooks/mutation/Grade/useDeleteGrade';
import { useDialog } from '../../../providers/DialogContext';
import { getGradeWithSignByGradePoints } from '../../../helpers/gradeFormatter';

import { GradePicker } from './GradePicker';
import { GridBoxWithCenteredContent } from './GridBoxWithCenteredContent';

type StudenWithGrades = {
  id: string;
  name: string;
  grades: Grade[];
};

export const GradeOverview = () => {
  const { currentClass, currentSubject } = useCourse();

  const { setDialog } = useDialog();

  const [selectedGradeType, setSelectedGradeType] = useState<GradeType>(
    GradeType.Oral,
  );

  const [students, setStudents] = useState<StudenWithGrades[]>([]);

  const [columns, setColumns] = useState<GridColDef[]>([]);

  const {
    isLoading: isLoadingStudents,
    data: retrievedStudents,
    isError: isErrorLoadingStudents,
  } = useStudentsByClass(currentClass.name);

  const {
    isLoading: isLoadingGrades,
    data: grades,
    isError: isErrorLoadingGrades,
  } = useGradesByClassSubjectAndType({
    subjectId: currentSubject.id,
    classId: currentClass.id,
    type: selectedGradeType,
  });

  const { mutate: deleteGrade } = useDeleteGrade();

  useEffect(() => {
    if (grades && retrievedStudents) {
      const studentsWithGrades = retrievedStudents.map((x) => ({
        id: x.id,
        name: `${x.lastName}, ${x.firstName}`,
        grades: grades.filter((g) => g.relatedStudentId == x.id),
      }));

      setStudents(studentsWithGrades);

      const allGrades = studentsWithGrades.flatMap((s) => s.grades);

      let maxGradeLength = 0;

      if (allGrades.length !== 0) {
        maxGradeLength = Math.max(...allGrades.map((s) => s.gradeFieldId));
      }

      const gradeColumns: GridColDef[] = [];

      for (let index = 1; index <= maxGradeLength; index++) {
        gradeColumns.unshift({
          field: `${index}`,
          headerName: `Grade ${index}`,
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
      }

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
            return (
              <GridBoxWithCenteredContent text={params.value?.toString()} />
            );
          },
        },
        ...gradeColumns,
      ]);
    }
  }, [grades, retrievedStudents]);

  if (isErrorLoadingGrades || isErrorLoadingStudents) {
    return (
      <Typography>
        Something went wrong while loading the students and grades. Please
        reload the page.
      </Typography>
    );
  }

  const handleAddGradesColumn = () => {
    const gradeFieldId = `${columns.length - 1}`;

    const newColumn = {
      field: gradeFieldId,
      headerName: `Grades ${columns.length - 1}`,
      type: 'number',
      width: 90,
    };

    // We alwayse want to display the newest grades after the student names
    const [studentColumn, averageGradeColumn, ...existingGrades] = columns;

    setColumns([
      studentColumn,
      averageGradeColumn,
      newColumn,
      ...existingGrades,
    ]);
  };

  const getGradeFromStudent = (studentId: string, gradeFieldId: string) => {
    const stundentIndex = students.findIndex((x) => x.id == studentId);

    if (stundentIndex === -1) {
      throw new Error(`Could not find a student with the id ${studentId}`);
    }

    const student = students[stundentIndex];

    const existingGradeIndex = student.grades.findIndex(
      (x) => x.gradeFieldId == Number.parseInt(gradeFieldId),
    );

    return existingGradeIndex !== -1
      ? student.grades[existingGradeIndex]
      : null;
  };

  const rows = students.map((student) => ({
    id: student.id,
    name: student.name,
    avgGrade: calculateAvargeGrade(student.grades.map((s) => s.gradePoints)),
    ...student.grades.reduce(
      (acc, grade) => ({
        ...acc,
        [grade.gradeFieldId]: grade,
      }),
      {},
    ),
  }));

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
      modalComponent: GradePicker,
      params: {
        selectedGrade: {
          gradeType: selectedGradeType,
          gradeFieldId: params.field,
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

  const handleTabChange = (_: React.SyntheticEvent, newValue: GradeType) => {
    setSelectedGradeType(newValue);
  };

  return (
    <PersonalContainer title="Grades">
      <Tabs value={selectedGradeType} onChange={handleTabChange}>
        <Tab label="Oral" value={GradeType.Oral} />
        <Tab label="Written" value={GradeType.Written} />
        <Tab label="Delivery" value={GradeType.Delivery} />
      </Tabs>

      {isLoadingGrades || isLoadingStudents ? (
        <Skeleton />
      ) : (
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
                    gradeType: currentGrade.type,
                  });
                }
              }
            }}
          />
        </>
      )}
    </PersonalContainer>
  );
};

function calculateAvargeGrade(grades: number[]) {
  if (grades.length === 0) {
    return;
  }

  const sum = grades.reduce((sum, p) => sum + p);

  return getGradeWithSignByGradePoints(Math.round(sum / grades.length));
}
