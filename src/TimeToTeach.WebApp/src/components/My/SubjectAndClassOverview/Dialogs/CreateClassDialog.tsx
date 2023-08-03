import { FunctionComponent, useState } from 'react';
import { Stack, Divider, TextField, Alert, Box } from '@mui/material';
import { DefaultValues, useForm } from 'react-hook-form';

import { GradeWeightType } from '../../../../types/my/gradeWeightType';
import { MultiAutoComplete } from '../../../Common/Autocomplete/MultiAutoComplete';
import { SimpleFormDialog } from '../../../Common/Dialog/SimpleFormDialog';
import { useCreateClass } from '../../../../hooks/mutation/Class/useCreateClass';
import { useDialog } from '../../../../providers/DialogContext';
import { GradeWeight } from '../../../../types/my/gradeWeight';
import { validateGradeWeights } from '../../../../helpers/gradeWeightValidator';
import { CreateOrEditClassFormProps } from '../CreateOrEditClassFormProps';
import { GradeWeightSliders } from '../GradeWeightSliders';
import { Student } from '../../../../types/my/student';
import { StudentWithClassNames } from '../../../../types/my/studentWithClassNames';

type CreateClassDialogProps = {
  existingClassNames: string[];
  existingSubjectNames: string[];
  existingStudents: StudentWithClassNames[];
};

export const CreateClassDialog: FunctionComponent<CreateClassDialogProps> = ({
  existingClassNames,
  existingSubjectNames,
  existingStudents,
}) => {
  // Todo: The weights array should be dynamic.
  const defaultValues: DefaultValues<CreateOrEditClassFormProps> = {
    className: '',
    weights: [0.5, 0.5],
    studentIds: [],
  };

  const {
    register,
    formState: { errors },
    handleSubmit,
    setError,
    control,
  } = useForm<CreateOrEditClassFormProps>({
    mode: 'onChange',
    defaultValues,
  });

  const [selectedStudents, setSelectedStudents] = useState<Student[]>([]);

  const [selectedSubjectNames, setSelectedSubjectNames] = useState<string[]>(
    [],
  );

  const { closeDialog } = useDialog();

  const onSuccess = () => {
    closeDialog();
  };

  const { isLoading, mutate: createClass } = useCreateClass({
    onSuccessCallback: onSuccess,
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

    data.studentIds = selectedStudents.map((x) => x.id);

    const gradeWeights: GradeWeight[] = data.weights.map((weight, index) => {
      return {
        type: GradeWeightType[
          GradeWeightType[index] as keyof typeof GradeWeightType
        ],
        percent: weight,
      };
    });

    createClass({
      subjectNames: selectedSubjectNames,
      name: data.className,
      gradeWeights,
      studentIds: data.studentIds,
    });
  });

  return (
    <SimpleFormDialog
      dialogTitle="Create class"
      isLoading={isLoading}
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
          <GradeWeightSliders control={control} />
          {errors.weights && (
            <Alert severity="error">{errors.weights.message}</Alert>
          )}
        </Box>
        <MultiAutoComplete
          getLabel={(student) => `${student.lastName}, ${student.firstName}`}
          items={existingStudents}
          labelText="Students"
          placeholderText="Select students"
          selectedItems={selectedStudents}
          setSelectedItems={setSelectedStudents}
          sx={{ mt: 2 }}
        />
        <MultiAutoComplete
          getLabel={(subjectName) => subjectName}
          items={existingSubjectNames}
          labelText="Subjects"
          placeholderText="Select subjects"
          selectedItems={selectedSubjectNames}
          setSelectedItems={setSelectedSubjectNames}
        />
      </Stack>
    </SimpleFormDialog>
  );
};
