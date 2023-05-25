import {
  Alert,
  Box,
  Divider,
  Slider,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { FunctionComponent, useEffect, useState } from 'react';
import { Controller, useForm, DefaultValues } from 'react-hook-form';

import { useUpdateClass } from '../../../../hooks/mutation/Class/useUpdateClass';
import { useDialog } from '../../../../providers/DialogContext';
import { SimpleFormDialog } from '../../../Common/Dialog/SimpleFormDialog';
import {
  MultiAutoComplete,
  MultiAutoCompleteOption,
} from '../../../Common/Autocomplete/MultiAutoComplete';
import { GradeWeightType } from '../../../../types/my/gradeWeightType';
import { getEnumValues } from '../../../../helpers/enumHelper';
import { updateClass } from '../../../../services/classService';
import { GradeWeight } from '../../../../types/my/gradeWeight';
import { useStudents } from '../../../../hooks/queries/useStudents';
import { ContentLoadingError } from '../../../Common/Error/ContentLoadingError';
import { ClassDetail } from '../../../../types/my/class';

type EditClassDialogProps = {
  editClass: ClassDetail;
  existingClassNames: string[];
};

type EditClassPros = {
  currentClassName: string;
  newClassName: string;
  studentIds: string[];
  weights: number[];
};

export const EditClassDialog: FunctionComponent<EditClassDialogProps> = ({
  editClass,
  existingClassNames,
}) => {
  const {
    data: students,
    isLoading: isLoadingStudents,
    isError: isErrorLoadingStudents,
  } = useStudents();

  const defaultValues: DefaultValues<EditClassPros> = {
    currentClassName: editClass.name,
    newClassName: editClass.name,
    weights: editClass.gradeWeights.map((x) => x.percent),
    studentIds: [],
  };

  const {
    register,
    formState: { errors },
    handleSubmit,
    watch,
    control,
  } = useForm<EditClassPros>({
    mode: 'onChange',
    defaultValues,
  });

  const [selectedStudents, setSelectedStudents] = useState<
    MultiAutoCompleteOption[]
  >([]);

  const [existingStudentOptions, setExistingStudentOptions] = useState<
    MultiAutoCompleteOption[]
  >([]);

  const { closeDialog } = useDialog();

  const onSuccess = () => {
    closeDialog();
  };

  const { isLoading } = useUpdateClass({
    onSuccessCallback: onSuccess,
  });

  useEffect(() => {
    if (!isLoadingStudents && students) {
      setExistingStudentOptions(
        students.map((s) => {
          return { label: `${s.lastName}, ${s.firstName}`, value: s.id };
        }),
      );

      const selectedStudentOptions = students
        .filter((s) => s.classes.includes(editClass.name))
        .map((s) => {
          return { label: `${s.lastName}, ${s.firstName}`, value: s.id };
        });

      setSelectedStudents(selectedStudentOptions);
    }
  }, [editClass.name, isLoadingStudents, students]);

  if (isErrorLoadingStudents) {
    return (
      <ContentLoadingError errorMessage="Something went wrong while loading the subjects" />
    );
  }

  const alreadyTakenClassNames = existingClassNames.filter(
    (c) => c != editClass.name,
  );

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

    updateClass({
      currentClassName: data.currentClassName!,
      studentIds: data.studentIds,
      newClassName: data.newClassName,
      gradeWeights,
    });
  });

  const validateSliders = () => {
    let percentSum = 0;

    getEnumValues(GradeWeightType).map((index) => {
      percentSum += watch(`weights.${index}`);
    });

    return percentSum === 100;
  };

  return (
    <SimpleFormDialog
      dialogTitle="Edit class"
      isLoading={isLoading || isLoadingStudents}
      onClose={closeDialog}
      onSubmit={onSubmit}
    >
      <Stack divider={<Divider />} spacing={2}>
        <TextField
          {...register('newClassName', {
            required: {
              value: true,
              message: 'Please enter a new class name.',
            },
            maxLength: {
              value: 50,
              message:
                'Class name is too long. The max length for a class name is 50 characters.',
            },
            validate: {
              unique: (name) =>
                !alreadyTakenClassNames.some(
                  (x) => x.toLowerCase() === name?.toLowerCase(),
                ) || 'A class with the same name already exists.',
            },
          })}
          label="New class name"
          margin="dense"
          variant="standard"
          autoFocus
          fullWidth
        />
        {errors.newClassName && (
          <Alert severity="error">{errors.newClassName.message}</Alert>
        )}
        <Box>
          <Typography>Gradeweights:</Typography>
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
                        valueLabelDisplay="on"
                        onChange={onChange}
                      />
                    </>
                  )}
                  rules={{
                    validate: { validateSliders },
                  }}
                />
              );
            })}
          </Box>
          {errors.weights && (
            <Alert severity="error">The total percentage must be 100%</Alert>
          )}
        </Box>
        <MultiAutoComplete
          items={existingStudentOptions}
          labelText="Students"
          placeholderText="Select students"
          selectedItems={selectedStudents}
          setSelectedItems={setSelectedStudents}
          sx={{ mt: 2 }}
        />
      </Stack>
    </SimpleFormDialog>
  );
};
