import { Button, Tab, Tabs } from '@mui/material';
import {
  DataGrid,
  GridCellEditCommitParams,
  GridColDef,
} from '@mui/x-data-grid';
import { useState } from 'react';

import { useStudentsByClass } from '../../../hooks/queries/useStudentsByClass';
import { PersonalContainer } from '../../../components/Common/Container/PersonalContainer';
import { Grade } from '../../../types/my/grade';
import { GradeType } from '../../../types/my/gradeType';
import { useGradesByClassSubjectAndType } from '../../../hooks/queries/useGradesByClassSubjectAndType';
import { useCourse } from '../../../providers/CourseContext';

type StudenWithGrades = {
  id: string;
  name: string;
  grades: Grade[];
};

export const GradeOverview = () => {
  const { currentClass, currentSubject } = useCourse();

  const [selectedTab, setSelectedTab] = useState(0);

  const {
    isLoading: loadingStudents,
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
    type: GradeType.Oral,
  });

  const studentOneGrade: Grade = {
    relatedStudentId: '1',
    gradeNumber: 1,
    type: GradeType.Oral,
    gradeFieldId: 'grades1',
  };
  const studentTwoGrade: Grade = {
    relatedStudentId: '2',
    gradeNumber: 2,
    type: GradeType.Oral,
    gradeFieldId: 'grades1',
  };
  const studentThreeGrade: Grade = {
    relatedStudentId: '3',
    gradeNumber: 3,
    type: GradeType.Oral,
    gradeFieldId: 'grades1',
  };

  const [students, setStudents] = useState<StudenWithGrades[]>([
    { id: '1', name: 'John Doe', grades: [studentOneGrade] },
    { id: '2', name: 'Jane Smith', grades: [studentTwoGrade] },
    { id: '3', name: 'Bob Johnson', grades: [studentThreeGrade] },
  ]);

  const gradesLengths = students.map((x) => x.grades.length);
  const maxGradeLength = Math.max(...gradesLengths);

  const gradeColumns: GridColDef[] = [];

  for (let index = 1; index <= maxGradeLength; index++) {
    gradeColumns.unshift({
      field: `grades${index}`,
      headerName: `Grade ${index}`,
      type: 'number',
      width: 90,
      editable: true,
    });
  }

  const [columns, setColumns] = useState<GridColDef[]>([
    { field: 'name', headerName: 'Name', width: 130 },
    ...gradeColumns,
  ]);

  const handleAddGradesColumn = () => {
    const gradeFieldId = `grades${columns.length}`;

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

    const newStudents = students.map((student) => ({
      ...student,
      grades: [...student.grades, { gradeFieldId, type: GradeType.Oral }],
    }));

    setStudents(newStudents);
  };

  const handleCellEditCommit = (params: GridCellEditCommitParams) => {
    const { id: studentId, field, value } = params;

    const stundentIndex = students.findIndex((x) => x.id == studentId);

    if (stundentIndex === -1) {
      throw new Error(`Could not find a student with the id ${studentId}`);
    }

    const updatedStudent = students[stundentIndex];

    const existingGradeIndex = updatedStudent.grades.findIndex(
      (x) => x.gradeFieldId == field,
    );

    // Check if grade already exist.
    if (existingGradeIndex !== -1) {
      updatedStudent.grades[existingGradeIndex].gradeNumber = value;
    } else {
      updatedStudent.grades.push({
        relatedStudentId: students[stundentIndex].id,
        gradeNumber: value,
        // Todo: Get type from current selected type.
        type: GradeType.Oral,
        gradeFieldId: field,
      });
    }

    setStudents([
      updatedStudent,
      ...students.filter((y) => y.id !== studentId),
    ]);
    // Todo: Update new Grade in backend.
  };

  // Todo: Use useMemo here
  const rows = students.map((student) => ({
    id: student.id,
    name: student.name,
    ...student.grades.reduce(
      (acc, grade, index) => ({
        ...acc,
        [`grades${index + 1}`]: grade.gradeNumber,
      }),
      {},
    ),
  }));

  return (
    <PersonalContainer title="Grades">
      <Tabs value={selectedTab}>
        <Tab label="Oral" />
        <Tab label="Written" />
        <Tab label="Delivery" />
      </Tabs>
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
    </PersonalContainer>
  );
};
