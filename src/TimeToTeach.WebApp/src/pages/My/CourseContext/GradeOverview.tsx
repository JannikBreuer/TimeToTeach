import { Button, Skeleton, Tab, Tabs, Typography } from '@mui/material';
import {
  DataGrid,
  GridCellEditCommitParams,
  GridColDef,
} from '@mui/x-data-grid';
import { useEffect, useState } from 'react';

import { useStudentsByClass } from '../../../hooks/queries/useStudentsByClass';
import { PersonalContainer } from '../../../components/Common/Container/PersonalContainer';
import { Grade } from '../../../types/my/grade';
import { GradeType } from '../../../types/my/gradeType';
import { useGradesByClassSubjectAndType } from '../../../hooks/queries/useGradesByClassSubjectAndType';
import { useCourse } from '../../../providers/CourseContext';
import { useCreateGrade } from '../../../hooks/mutation/Grade/useCreateGrade';
import { useUpdateGrade } from '../../../hooks/mutation/Grade/useUpdateGrade';
import { useDeleteGrade } from '../../../hooks/mutation/Grade/useDeleteGrade';

type StudenWithGrades = {
  id: string;
  name: string;
  grades: Grade[];
};

export const GradeOverview = () => {
  const { currentClass, currentSubject } = useCourse();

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

  const { mutate: createGrade } = useCreateGrade();

  const { mutate: updateGrade } = useUpdateGrade();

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
          editable: true,
        });
      }

      setColumns([
        { field: 'name', headerName: 'Name', width: 130 },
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
    const gradeFieldId = `${columns.length}`;

    const newColumn = {
      field: gradeFieldId,
      headerName: `Grades ${columns.length}`,
      type: 'number',
      width: 90,
      editable: true,
    };

    // We alwayse want to display the newest grades after the student names
    const [studentColumn, ...existingGrades] = columns;

    setColumns([studentColumn, newColumn, ...existingGrades]);
  };

  const handleCellEditCommit = (params: GridCellEditCommitParams) => {
    const { id: studentId, field, value } = params;

    if (value === undefined) {
      return;
    }

    const stundentIndex = students.findIndex((x) => x.id == studentId);

    if (stundentIndex === -1) {
      throw new Error(`Could not find a student with the id ${studentId}`);
    }

    const updatedStudent = students[stundentIndex];

    const existingGradeIndex = updatedStudent.grades.findIndex(
      (x) => x.gradeFieldId == Number.parseInt(field),
    );

    // Check if grade already exist.
    if (existingGradeIndex !== -1) {
      if (value === null) {
        deleteGrade({
          gradeType: selectedGradeType,
          gradeId: updatedStudent.grades[existingGradeIndex].id,
          relatedClassId: currentClass.id,
          relatedSubjectId: currentSubject.id,
        });
      } else {
        updateGrade({
          gradeType: selectedGradeType,
          gradeId: updatedStudent.grades[existingGradeIndex].id,
          relatedClassId: currentClass.id,
          relatedSubjectId: currentSubject.id,
          newAmount: value,
        });
      }
    } else {
      createGrade({
        relatedClassId: currentClass.id,
        relatedSubjectId: currentSubject.id,
        gradeType: selectedGradeType,
        gradeNumber: value,
        relatedStudentId: students[stundentIndex].id,
        gradeFieldId: field,
      });
    }
  };

  // Todo: Use useMemo here
  const rows = students.map((student) => ({
    id: student.id,
    name: student.name,
    ...student.grades.reduce(
      (acc, grade) => ({
        ...acc,
        [grade.gradeFieldId]: grade.gradeNumber,
      }),
      {},
    ),
  }));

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
            onCellEditCommit={handleCellEditCommit}
          />
        </>
      )}
    </PersonalContainer>
  );
};
