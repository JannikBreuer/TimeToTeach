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

import { getEnumValues } from '../../../../helpers/enumHelper';
import { GradeWeightType } from '../../../../types/my/gradeWeightType';
import {
  MultiAutoComplete,
  MultiAutoCompleteOption,
} from '../../../Common/Autocomplete/MultiAutoComplete';
import { SimpleFormDialog } from '../../../Common/Dialog/SimpleFormDialog';
import { useStudents } from '../../../../hooks/queries/useStudents';
import { useCreateClass } from '../../../../hooks/mutation/Class/useCreateClass';
import { useDialog } from '../../../../providers/DialogContext';
import { ContentLoadingError } from '../../../Common/Error/ContentLoadingError';
import { GradeWeight } from '../../../../types/my/gradeWeight';
import { validateGradeWeights } from '../../../../helpers/gradeWeightValidator';
import { ClassDetail } from '../../../../types/my/class';
import { useUpdateClass } from '../../../../hooks/mutation/Class/useUpdateClass';

type CreateClassDialogProps = {
  existingClass: ClassDetail | null;
  existingClassNames: string[];
  existingSubjectNames: string[];
};

type CreateOrEditClassFormPros = {
  className: string;
  studentIds: string[];
  weights: number[];
};

export const CreateClassDialog: FunctionComponent<CreateClassDialogProps> = ({
  existingClassNames,
  existingSubjectNames,
  existingClass,
}) => {
  const {
    data: students,
    isLoading: isLoadingStudents,
    isError: isErrorLoadingStudents,
  } = useStudents();

  const isUpdatingClass = existingClass != null;

  const defaultValues: DefaultValues<CreateOrEditClassFormPros> = {
    className: '',
    weights: isUpdatingClass
      ? existingClass.gradeWeights.map((x) => x.percent)
      : [50, 50],
    studentIds: [],
  };

  const {
    register,
    formState: { errors },
    handleSubmit,
    setError,
    control,
  } = useForm<CreateOrEditClassFormPros>({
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

  const { isLoading: isLoadingCreateClass, mutate: createClass } =
    useCreateClass({
      onSuccessCallback: onSuccess,
    });

  const { isLoading: isLoadingUpdateClass, mutate: updateClass } =
    useUpdateClass({
      onSuccessCallback: onSuccess,
    });

  useEffect(() => {
    if (!isLoadingStudents && students) {
      setExistingStudentOptions(
        students.map((s) => {
          return { label: `${s.lastName}, ${s.firstName}`, value: s.id };
        }),
      );

      if (isUpdatingClass) {
        const selectedStudentOptions = students
          .filter((s) => s.classes.includes(existingClass.name))
          .map((s) => {
            return { label: `${s.lastName}, ${s.firstName}`, value: s.id };
          });

        setSelectedStudents(selectedStudentOptions);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoadingStudents]);

  if (isErrorLoadingStudents) {
    return (
      <ContentLoadingError errorMessage="Something went wrong while loading the subjects" />
    );
  }

  const existingSubjectOptions = existingSubjectNames.map((s) => {
    return { label: s, value: s };
  });

  const onSubmit = handleSubmit((data) => {
    const result = validateGradeWeights(data.weights);

    if (!result.isValid) {
      setError('weights', {
        type: 'manual',
        message: result.errorMessage!,
      });

      return;
    }

    data.studentIds = selectedStudents.map((x) => x.value);

    const gradeWeights: GradeWeight[] = data.weights.map((weight, index) => {
      return {
        type: GradeWeightType[
          GradeWeightType[index] as keyof typeof GradeWeightType
        ],
        percent: weight,
      };
    });

    if (isUpdatingClass) {
      updateClass({
        currentClassName: existingClass.name!,
        studentIds: data.studentIds,
        newClassName: data.className,
        gradeWeights,
      });
    } else {
      createClass({
        subjectNames: selectedSubjects.map((x) => x.value),
        name: data.className,
        gradeWeights,
        studentIds: data.studentIds,
      });
    }
  });

  return (
    <SimpleFormDialog
      dialogTitle={isUpdatingClass ? '' : 'Create class'}
      isLoading={
        isLoadingCreateClass || isLoadingUpdateClass || isLoadingStudents
      }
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
                unique: (className) =>
                  !existingClassNames?.some(
                    (x) => x.toLowerCase() === className?.toLowerCase(),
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
          <Typography variant="inputLabel">Gradeweights:</Typography>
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
                        max={0.9}
                        min={0.1}
                        step={0.1}
                        value={value}
                        valueLabelDisplay="on"
                        onChange={onChange}
                      />
                    </>
                  )}
                />
              );
            })}

            {errors.weights && (
              <Alert severity="error">{errors.weights.message}</Alert>
            )}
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
