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
import {
  CreateGrade,
  useCreateGrade,
} from '../../../hooks/mutation/Grade/useCreateGrade';
import {
  NOTIFICATION_TYPE,
  useNotification,
} from '../../../providers/NotificationContext';

type StudenWithGrades = {
  id: string;
  name: string;
  grades: Grade[];
};

export const GradeOverview = () => {
  const { currentClass, currentSubject } = useCourse();

  const [selectedTab, setSelectedTab] = useState(0);

  const [students, setStudents] = useState<StudenWithGrades[]>([]);

  const [columns, setColumns] = useState<GridColDef[]>([]);

  const { createNotification } = useNotification();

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
    type: GradeType.Oral,
  });

  const onError = (failedRequest: CreateGrade) => {
    createNotification(`Failed to update the grade`, NOTIFICATION_TYPE.ERROR);
  };

  // const onSuccess = () => {};

  const { mutate: createGrade } = useCreateGrade();

  useEffect(() => {
    if (grades && retrievedStudents) {
      const studentsWithGrades = retrievedStudents.map((x) => ({
        id: x.id,
        name: `${x.lastName}, ${x.firstName}`,
        grades: grades.filter((g) => g.relatedStudentId == x.id),
      }));

      setStudents(studentsWithGrades);

      const allGrades = studentsWithGrades.flatMap((s) => s.grades);

      console.log(allGrades);

      let maxGradeLength = 0;

      if (allGrades.length !== 0) {
        maxGradeLength = Math.max(...allGrades.map((s) => s.gradeFieldId));
      }
      console.log(maxGradeLength);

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

  if (isLoadingGrades || isLoadingStudents) {
    return <Skeleton />;
  }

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
      updatedStudent.grades[existingGradeIndex].gradeNumber = value;
    } else {
      createGrade({
        relatedClassId: currentClass.id,
        relatedSubjectId: currentSubject.id,
        gradeType: GradeType.Oral,
        gradeNumber: value,
        relatedStudentId: students[stundentIndex].id,
        gradeFieldId: field,
      });
    }

    // setStudents([
    //   updatedStudent,
    //   ...students.filter((y) => y.id !== studentId),
    // ]);

    // Todo: Update new Grade in backend.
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
