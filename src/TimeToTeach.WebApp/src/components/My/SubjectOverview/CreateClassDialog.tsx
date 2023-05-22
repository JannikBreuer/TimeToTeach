import { FunctionComponent, useEffect, useState } from 'react';
import {
  Stack,
  Divider,
  TextField,
  Alert,
  Box,
  Typography,
  Slider,
} from '@mui/material';
import { Controller, DefaultValues, useForm } from 'react-hook-form';

import { getEnumValues } from '../../../helpers/enumHelper';
import { GradeWeightType } from '../../../types/my/gradeWeightingType';
import {
  MultiAutoComplete,
  MultiAutoCompleteOption,
} from '../../Common/Autocomplete/MultiAutoComplete';
import { SimpleFormDialog } from '../../Common/Dialog/SimpleFormDialog';
import { useStudents } from '../../../hooks/queries/useStudents';
import { useCreateClass } from '../../../hooks/mutation/Class/useCreateClass';
import { useDialog } from '../../../providers/DialogContext';
import { ContentLoadingError } from '../../Common/Error/ContentLoadingError';
import { GradeWeight } from '../../../types/my/gradeWeight';
import { createClass } from '../../../services/classService';

type CreateClassDialogProps = {
  existingClassNames: string[];
  existingSubjectNames: string[];
};

type CreateClassFormPros = {
  className: string;
  studentIds: string[];
  weights: number[];
};

export const CreateClassDialog: FunctionComponent<CreateClassDialogProps> = ({
  existingClassNames,
  existingSubjectNames,
}) => {
  const {
    data: students,
    isLoading: isLoadingStudents,
    isError: isErrorLoadingStudents,
  } = useStudents();

  const defaultValues: DefaultValues<CreateClassFormPros> = {
    className: '',
    weights: [0, 0],
    studentIds: [],
  };

  const {
    register,
    formState: { errors },
    handleSubmit,
    control,
  } = useForm<CreateClassFormPros>({
    mode: 'onChange',
    defaultValues,
  });

  const [selectedStudents, setSelectedStudents] = useState<
    MultiAutoCompleteOption[]
  >([]);

  const [selectedSubjects, setSelectedSubjects] = useState<
    MultiAutoCompleteOption[]
  >([]);

  const [existingStudentOptions, setExistingStudentOptions] = useState<
    MultiAutoCompleteOption[]
  >([]);

  const { closeDialog } = useDialog();

  const onSuccess = () => {
    closeDialog();
  };

  const { isLoading } = useCreateClass({
    onSuccessCallback: onSuccess,
  });

  useEffect(() => {
    if (!isLoadingStudents && students) {
      setExistingStudentOptions(
        students.map((s) => {
          return { label: `${s.lastName}, ${s.firstName}`, value: s.id };
        }),
      );
    }
  }, [isLoadingStudents, students]);

  if (isErrorLoadingStudents) {
    return (
      <ContentLoadingError errorMessage="Something went wrong while loading the subjects" />
    );
  }

  const existingSubjectOptions = existingSubjectNames.map((s) => {
    return { label: s, value: s };
  });

  const onSubmit = handleSubmit((data) => {
    data.studentIds = selectedStudents.map((x) => x.value);

    const gradeWeights: GradeWeight[] = data.weights.map((weight, index) => {
      return {
        type: GradeWeightType[
          GradeWeightType[index] as keyof typeof GradeWeightType
        ],
        percent: weight,
      };
    });

    createClass({
      subjectNames: selectedSubjects.map((x) => x.value),
      name: data.className,
      gradeWeights,
      studentIds: data.studentIds,
    });
  });

  return (
    <SimpleFormDialog
      dialogTitle="Create class"
      isLoading={isLoading || isLoadingStudents}
      onClose={closeDialog}
      onSubmit={onSubmit}
    >
      <Stack divider={<Divider />} spacing={2}>
        <Box>
          <TextField
            {...register('className', {
              required: {
                value: true,
                message: 'Please enter a class name.',
              },
              maxLength: {
                value: 50,
                message:
                  'Class name is too long. The max length for a class name is 50 characters.',
              },
              validate: {
                unique: (name) =>
                  !existingClassNames.some(
                    (x) => x.toLowerCase() === name?.toLowerCase(),
                  ) || 'A class with the same name already exists.',
              },
            })}
            label="Class name"
            margin="dense"
            variant="outlined"
            autoFocus
            fullWidth
          />
          {errors.className && (
            <Alert severity="error">{errors.className.message}</Alert>
          )}
        </Box>
        <Box>
          <Typography sx={{ fontWeight: '500' }}>Gradeweights:</Typography>
          <Box sx={{ ml: 2, mt: 2 }}>
            {getEnumValues(GradeWeightType).map((type, index) => {
              return (
                <Controller
                  key={type}
                  control={control}
                  name={`weights.${index}`}
                  render={({ field: { value, onChange } }) => (
                    <>
                      <Typography>{GradeWeightType[index]}</Typography>
                      <Slider
                        max={90}
                        min={10}
                        step={10}
                        value={value}
                        valueLabelDisplay="auto"
                        onChange={onChange}
                      />
                    </>
                  )}
                />
              );
            })}
          </Box>
        </Box>
        <MultiAutoComplete
          items={existingStudentOptions}
          labelText="Students"
          placeholderText="Select students"
          selectedItems={selectedStudents}
          setSelectedItems={setSelectedStudents}
          sx={{ mt: 2 }}
        />
        <MultiAutoComplete
          items={existingSubjectOptions}
          labelText="Subjects"
          placeholderText="Select subjects"
          selectedItems={selectedSubjects}
          setSelectedItems={setSelectedSubjects}
        />
      </Stack>
    </SimpleFormDialog>
  );
};
